import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

export interface CommentAuthor {
  id: number | string
  name: string
  initial: string
  color: string
}

export interface CommentReplyTo {
  id: number
  body: string | null
  isDeleted: boolean
  senderName: string
}

export interface PostComment {
  id: number
  matchRequestId: number
  body: string | null
  isDeleted: boolean
  editedAt: string | null
  createdAt: string
  replyTo: CommentReplyTo | null
  likeCount: number
  likedByMe: boolean
  isMine: boolean
  author: CommentAuthor
}

export const useCommentsStore = defineStore('comments', {
  state: () => ({
    commentsByPost: {} as Record<number, PostComment[]>,
    loadingByPost: {} as Record<number, boolean>,
    subscribedPostIds: new Set<number>(),
  }),

  getters: {
    countFor: (state) => (matchRequestId: number) =>
      (state.commentsByPost[matchRequestId] || []).filter((c) => !c.isDeleted).length,
  },

  actions: {
    mapComment(c: any): PostComment {
      const authStore = useAuthStore()
      return {
        id: c.id,
        matchRequestId: c.match_request_id,
        body: c.is_deleted ? null : c.body,
        isDeleted: !!c.is_deleted,
        editedAt: c.edited_at ?? null,
        createdAt: c.created_at,
        replyTo: c.reply_to
          ? { id: c.reply_to.id, body: c.reply_to.is_deleted ? null : c.reply_to.body, isDeleted: !!c.reply_to.is_deleted, senderName: c.reply_to.sender_name }
          : null,
        likeCount: c.like_count || 0,
        likedByMe: !!c.liked_by_me,
        isMine: authStore.user != null && String(c.user.id) === String(authStore.user.id),
        author: { id: c.user.id, name: c.user.name, initial: c.user.initial, color: c.user.color },
      }
    },

    async fetchComments(matchRequestId: number) {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (!authStore.token) return

      this.loadingByPost[matchRequestId] = true
      try {
        const data = await useApi<any[]>(`/matches/${matchRequestId}/comments`)
        this.commentsByPost[matchRequestId] = data.map((c) => this.mapComment(c))
        this.subscribeTo(matchRequestId)
      } catch (err) {
        console.error('Failed to fetch comments:', err)
      } finally {
        this.loadingByPost[matchRequestId] = false
      }
    },

    async postComment(matchRequestId: number, body: string, replyToCommentId?: number | null) {
      const authStore = useAuthStore()
      if (!authStore.token || !body.trim()) return null

      try {
        const data = await useApi<any>(`/matches/${matchRequestId}/comments`, {
          method: 'POST',
          body: { body: body.trim(), reply_to_comment_id: replyToCommentId ?? null },
        })
        const mapped = this.mapComment(data)
        this.handleIncoming(mapped)
        return mapped
      } catch (err) {
        console.error('Failed to post comment:', err)
        return null
      }
    },

    async editComment(matchRequestId: number, commentId: number, body: string) {
      const authStore = useAuthStore()
      if (!authStore.token || !body.trim()) return
      try {
        const data = await useApi<any>(`/matches/${matchRequestId}/comments/${commentId}`, {
          method: 'PUT',
          body: { body: body.trim() },
        })
        this.handleUpdated(this.mapComment(data))
      } catch (err) {
        console.error('Failed to edit comment:', err)
      }
    },

    async deleteComment(matchRequestId: number, commentId: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      try {
        await useApi(`/matches/${matchRequestId}/comments/${commentId}`, { method: 'DELETE' })
        this.handleDeleted(matchRequestId, commentId)
      } catch (err) {
        console.error('Failed to delete comment:', err)
      }
    },

    async toggleLike(matchRequestId: number, commentId: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      const list = this.commentsByPost[matchRequestId]
      const comment = list?.find((c) => c.id === commentId)
      if (!comment) return

      // Optimistic — flip immediately, reconcile (or revert) once the request resolves.
      const previousLiked = comment.likedByMe
      const previousCount = comment.likeCount
      comment.likedByMe = !previousLiked
      comment.likeCount = previousLiked ? previousCount - 1 : previousCount + 1

      try {
        const data = await useApi<any>(`/matches/${matchRequestId}/comments/${commentId}/like`, { method: 'POST' })
        comment.likedByMe = !!data.liked_by_me
        comment.likeCount = data.like_count
      } catch (err) {
        comment.likedByMe = previousLiked
        comment.likeCount = previousCount
        console.error('Failed to toggle like:', err)
      }
    },

    subscribeTo(matchRequestId: number) {
      if (!import.meta.client) return
      if (this.subscribedPostIds.has(matchRequestId)) return
      const { $echo } = useNuxtApp()
      if (!$echo) return
      this.subscribedPostIds.add(matchRequestId)

      ;($echo as any)
        .private(`match-request.${matchRequestId}`)
        .listen('.comment.posted', (e: any) => {
          this.handleIncoming(this.mapComment(e))
        })
        .listen('.comment.updated', (e: any) => {
          this.handleUpdated(this.mapComment(e))
        })
        .listen('.comment.deleted', (e: any) => {
          this.handleDeleted(e.match_request_id, e.comment_id)
        })
        .listen('.comment.liked', (e: any) => {
          this.handleLiked(e.match_request_id, e.comment_id, e.like_count)
        })
    },

    handleIncoming(comment: PostComment) {
      const list = this.commentsByPost[comment.matchRequestId] || []
      if (list.some((c) => c.id === comment.id)) return
      list.push(comment)
      this.commentsByPost[comment.matchRequestId] = list
    },

    handleUpdated(comment: PostComment) {
      const list = this.commentsByPost[comment.matchRequestId]
      const idx = list?.findIndex((c) => c.id === comment.id)
      if (list && idx != null && idx !== -1) {
        // Preserve this viewer's own likedByMe — broadcast payloads don't carry it.
        const likedByMe = list[idx].likedByMe
        list[idx] = { ...comment, likedByMe }
      }
    },

    handleDeleted(matchRequestId: number, commentId: number) {
      const list = this.commentsByPost[matchRequestId]
      const comment = list?.find((c) => c.id === commentId)
      if (comment) {
        comment.isDeleted = true
        comment.body = null
      }
    },

    handleLiked(matchRequestId: number, commentId: number, likeCount: number) {
      const list = this.commentsByPost[matchRequestId]
      const comment = list?.find((c) => c.id === commentId)
      if (comment) comment.likeCount = likeCount
    },

    unsubscribeAll() {
      if (import.meta.client) {
        const { $echo } = useNuxtApp()
        this.subscribedPostIds.forEach((id) => {
          ;(($echo as any) || null)?.leave(`match-request.${id}`)
        })
      }
      this.subscribedPostIds.clear()
      this.commentsByPost = {}
      this.loadingByPost = {}
    },
  },
})
