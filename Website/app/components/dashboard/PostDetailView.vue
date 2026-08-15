<template>
  <div class="pdv">

    <!-- ── Back button ─────────────────────────────── -->
    <button class="pdv__back" @click="$emit('back')">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
      Back
    </button>

    <!-- ── Two-column layout ──────────────────────── -->
    <div class="pdv__layout">

      <!-- LEFT: Profile panel -->
      <aside class="pdv__profile-panel">
        <div class="pdv__avatar" :style="{ background: post.userAvatarColor || '#2e3050' }">
          {{ post.userAvatarInitial || post.userName.charAt(0).toUpperCase() }}
        </div>
        <h2 class="pdv__pname">{{ post.userName }}</h2>
        <div class="pdv__pmeta">
          <div class="pdv__pmeta-row">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
              <path d="M19 10v1a7 7 0 0 1-14 0v-1"/>
            </svg>
            <span>Mic on</span>
          </div>
          <div class="pdv__pmeta-row">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <span>{{ post.userSubtext || 'Russian' }}</span>
          </div>
        </div>
        <button
          v-if="post.userId != null && String(post.userId) !== String(authStore.user?.id)"
          class="pdv__chat-btn"
          @click="$emit('start-chat', { userId: post.userId, name: post.userName, initial: post.userAvatarInitial || post.userName.charAt(0).toUpperCase(), avatarBg: post.userAvatarColor })"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          Chat
        </button>
      </aside>

      <!-- RIGHT: Post content -->
      <div class="pdv__content">

        <!-- Game banner -->
        <div class="pdv__banner">
          <img :src="bannerSrc" alt="Game banner" class="pdv__banner-img" />
          <div class="pdv__banner-overlay">
            <div class="pdv__banner-game">
              <svg v-if="post.game.toLowerCase().includes('apex')" width="16" height="16" viewBox="0 0 24 24" fill="#ef4444">
                <path d="M12 2L2 22h4.5l2.5-5h6l2.5 5H22L12 2zm0 6.5l2.2 4.5h-4.4L12 8.5z"/>
              </svg>
              <span>{{ post.game }}</span>
            </div>
            <button class="pdv__banner-more">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="19" r="1" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Tags row (scrollable) -->
        <div class="pdv__tags">
          <span v-for="(tag, i) in allTags" :key="i" class="pdv__tag">
            <span v-if="tag.icon">{{ tag.icon }}</span>{{ tag.label }}
          </span>
        </div>

        <!-- Description -->
        <div class="pdv__section">
          <h4 class="pdv__section-title">Description</h4>
          <p class="pdv__desc">{{ post.message }}</p>
        </div>

        <!-- Sessions -->
        <div class="pdv__section">
          <h4 class="pdv__section-title">Sessions</h4>

          <div class="pdv__session-card">
            <!-- Date + Duration chips -->
            <div class="pdv__session-meta">
              <span class="pdv__session-chip">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {{ post.scheduleDate || '16 Aug, 15:00' }}
              </span>
              <span class="pdv__session-chip">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                {{ post.duration || '4h' }}
              </span>
            </div>

            <!-- Members + Join row -->
            <div class="pdv__session-row">
              <div class="pdv__session-avatars">
                <!-- Host avatar -->
                <div class="pdv__session-avatar" :style="{ background: post.userAvatarColor || '#2e3050' }" :title="post.userName">
                  {{ post.userAvatarInitial || post.userName.charAt(0) }}
                </div>
                <!-- Extra member -->
                <div class="pdv__session-avatar pdv__session-avatar--member" title="jandon96">J</div>
                <!-- Plus slot -->
                <div class="pdv__session-avatar pdv__session-avatar--add">+</div>
              </div>
              <button class="pdv__join-btn" @click="showSessionModal = true">Join</button>
            </div>
          </div>

          <p class="pdv__updated">Updated {{ post.sentTimeAgo || '4 days ago' }}</p>
        </div>

        <!-- Comments -->
        <div class="pdv__section">
          <h4 class="pdv__section-title">
            Comments
            <span class="pdv__cmt-count">{{ commentsStore.countFor(apiId) }}</span>
          </h4>

          <div v-if="commentsStore.loadingByPost[apiId]" class="pdv__cmt-empty">Loading comments…</div>
          <div v-else-if="comments.length === 0" class="pdv__cmt-empty">No comments yet — start the conversation.</div>

          <div v-else class="pdv__comments-list">
            <div v-for="cmt in comments" :key="cmt.id" class="pdv__cmt">
              <div class="pdv__cmt-avatar" :style="{ background: cmt.author.color }">{{ cmt.author.initial }}</div>
              <div class="pdv__cmt-body">
                <div class="pdv__cmt-header">
                  <span class="pdv__cmt-name">{{ cmt.author.name }}</span>
                  <span v-if="cmt.editedAt && !cmt.isDeleted" class="pdv__cmt-edited">(edited)</span>
                  <span class="pdv__cmt-time">{{ formatTime(cmt.createdAt) }}</span>
                </div>

                <template v-if="cmt.isDeleted">
                  <p class="pdv__cmt-text pdv__cmt-text--deleted">🚫 This comment was deleted</p>
                </template>
                <template v-else-if="editingCommentId === cmt.id">
                  <div class="pdv__cmt-edit-row">
                    <input v-model="editingBody" class="pdv__cmt-edit-input" @keydown.enter="submitEdit(cmt.id)" @keydown.esc="cancelEdit" />
                    <button class="pdv__cmt-edit-save" @click="submitEdit(cmt.id)">Save</button>
                    <button class="pdv__cmt-edit-cancel" @click="cancelEdit">Cancel</button>
                  </div>
                </template>
                <template v-else>
                  <div v-if="cmt.replyTo" class="pdv__cmt-reply-quote">
                    <strong>{{ cmt.replyTo.senderName }}</strong>
                    <span>{{ cmt.replyTo.isDeleted ? 'This comment was deleted' : cmt.replyTo.body }}</span>
                  </div>
                  <p class="pdv__cmt-text">{{ cmt.body }}</p>
                </template>

                <div v-if="!cmt.isDeleted && editingCommentId !== cmt.id" class="pdv__cmt-actions">
                  <button class="pdv__cmt-like" :class="{ 'pdv__cmt-like--active': cmt.likedByMe }" @click="commentsStore.toggleLike(apiId, cmt.id)">
                    <svg width="13" height="13" viewBox="0 0 24 24" :fill="cmt.likedByMe ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    <span v-if="cmt.likeCount > 0">{{ cmt.likeCount }}</span>
                  </button>
                  <button class="pdv__cmt-reply" @click="startReply(cmt)">↩ Reply</button>
                  <button v-if="cmt.isMine" class="pdv__cmt-reply" @click="startEdit(cmt)">Edit</button>
                  <button v-if="cmt.isMine || isHost" class="pdv__cmt-reply pdv__cmt-reply--danger" @click="removeComment(cmt.id)">Delete</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Reply preview -->
          <div v-if="replyingTo" class="pdv__cmt-reply-preview">
            <div>
              <strong>Replying to {{ replyingTo.author.name }}</strong>
              <span>{{ replyingTo.body }}</span>
            </div>
            <button @click="replyingTo = null">✕</button>
          </div>

          <!-- Comment input -->
          <div class="pdv__cmt-input-row">
            <input class="pdv__cmt-input" type="text" placeholder="Comment..." v-model="newComment" @keydown.enter="postComment" />
            <button class="pdv__cmt-send" @click="postComment">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>

      </div><!-- /pdv__content -->
    </div><!-- /pdv__layout -->

    <!-- Session Details Modal -->
    <DashboardSessionDetailsModal
      v-if="showSessionModal"
      :schedule-date="post.scheduleDate"
      :duration="post.duration"
      :host-name="post.userName"
      :host-initial="post.userAvatarInitial"
      :host-color="post.userAvatarColor"
      :discord-invite-url="post.discordInviteUrl"
      :total-slots="post.maxPlayers || 3"
      :members="post.members"
      :joined-by-me="post.joinedByMe"
      :is-busy="isJoinLeaveBusy"
      @close="showSessionModal = false"
      @join="handleJoin"
      @leave="handleLeave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useDashboardStore } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'
import { useCommentsStore, type PostComment } from '~/stores/comments'

const store = useDashboardStore()
const authStore = useAuthStore()
const commentsStore = useCommentsStore()

interface PostData {
  id: string | number
  apiId?: number
  game: string
  platform?: string
  userId?: number | string
  userName: string
  userAvatarInitial?: string
  userAvatarColor?: string
  userSubtext?: string
  message: string
  tags?: Array<{ label: string; icon?: string }>
  scheduleDate?: string
  duration?: string
  spotsFilled?: string
  sentTimeAgo?: string
  commentCount?: number
  badgeText?: string
  isLive?: boolean
  liveTimer?: string
  discordInviteUrl?: string | null
  maxPlayers?: number
  members?: Array<{ userId: number | string; name: string; initial: string; color?: string; isHost?: boolean }>
  joinedByMe?: boolean
}

const props = defineProps<{ post: PostData }>()
const emit = defineEmits<{
  (e: 'back'): void
  (e: 'start-chat', person: { userId: number | string; name: string; initial: string; avatarBg?: string }): void
}>()

const showSessionModal = ref(false)
const newComment = ref('')
const replyingTo = ref<PostComment | null>(null)
const editingCommentId = ref<number | null>(null)
const editingBody = ref('')

// Game banner — use our generated Apex banner for Apex Legends posts, else gradient
const bannerSrc = computed(() =>
  props.post.game.toLowerCase().includes('apex') ? '/apex-banner.png' : ''
)

const allTags = computed(() => [
  ...(props.post.tags || []),
  { label: 'Action seeker', icon: '💀' },
  { label: 'BR', icon: '🎯' },
  { label: 'Silver', icon: '🥈' },
  { label: 'Wraith', icon: '👻' },
  { label: 'Europe', icon: '🌍' },
])

const apiId = computed(() => props.post.apiId ?? 0)
const comments = computed(() => commentsStore.commentsByPost[apiId.value] || [])
const isHost = computed(() =>
  props.post.userId != null && authStore.user != null && String(props.post.userId) === String(authStore.user.id)
)

function formatTime(iso: string) {
  const date = new Date(iso)
  const diffMs = Date.now() - date.getTime()
  const mins = Math.floor(diffMs / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

function loadComments() {
  if (apiId.value) commentsStore.fetchComments(apiId.value)
}

onMounted(loadComments)
watch(() => props.post.apiId, loadComments)

async function postComment() {
  const body = newComment.value.trim()
  if (!body || !apiId.value) return
  newComment.value = ''
  const replyId = replyingTo.value?.id ?? null
  replyingTo.value = null
  await commentsStore.postComment(apiId.value, body, replyId)
}

function startReply(cmt: PostComment) {
  editingCommentId.value = null
  replyingTo.value = cmt
}

function startEdit(cmt: PostComment) {
  replyingTo.value = null
  editingCommentId.value = cmt.id
  editingBody.value = cmt.body || ''
}

function cancelEdit() {
  editingCommentId.value = null
  editingBody.value = ''
}

async function submitEdit(commentId: number) {
  const body = editingBody.value.trim()
  if (!body || !apiId.value) return
  await commentsStore.editComment(apiId.value, commentId, body)
  cancelEdit()
}

function removeComment(commentId: number) {
  if (!apiId.value) return
  if (!confirm('Delete this comment?')) return
  commentsStore.deleteComment(apiId.value, commentId)
}

const isJoinLeaveBusy = ref(false)

async function handleJoin() {
  isJoinLeaveBusy.value = true
  const result = await store.joinLfgPost(props.post.id)
  isJoinLeaveBusy.value = false

  if (result.success && result.discordInviteUrl) {
    // Connect the player to the squad's real Discord voice channel.
    window.open(result.discordInviteUrl, '_blank', 'noopener,noreferrer')
  }
}

async function handleLeave() {
  isJoinLeaveBusy.value = true
  await store.leaveLfgPost(props.post.id)
  isJoinLeaveBusy.value = false
}
</script>

<style scoped>
/* ── Root ────────────────────────────────────────── */
.pdv {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 900px;
}

/* ── Back button ─────────────────────────────────── */
.pdv__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #5a5c78;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
  transition: color 0.15s;
}
.pdv__back:hover { color: #ffffff; }

/* ── Two-column layout ───────────────────────────── */
.pdv__layout {
  display: flex;
  gap: 0;
  align-items: flex-start;
  width: 100%;
}

/* ── LEFT: profile panel ─────────────────────────── */
.pdv__profile-panel {
  width: 200px;
  min-width: 180px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 16px;
  background: #161728;
}

.pdv__avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  background: #2e3050;
}

.pdv__pname {
  font-size: 17px;
  font-weight: 700;
  color: #ffffff;
  text-align: center;
}

.pdv__pmeta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}
.pdv__pmeta-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #5a5c78;
}

.pdv__chat-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #4f46e5;
  color: #fff;
  border: none;
  padding: 9px 24px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  margin-top: 6px;
  transition: background 0.15s;
  width: 100%;
  justify-content: center;
}
.pdv__chat-btn:hover { background: #4338ca; }

/* ── RIGHT: content ──────────────────────────────── */
.pdv__content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #12131f;
}

/* ── Banner ──────────────────────────────────────── */
.pdv__banner {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
}
.pdv__banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}
.pdv__banner-overlay {
  position: absolute;
  top: 10px;
  left: 14px;
  right: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pdv__banner-game {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(4px);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
}
.pdv__banner-more {
  background: rgba(0,0,0,0.5);
  border: none;
  color: #fff;
  border-radius: 6px;
  padding: 4px 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

/* ── Tags ────────────────────────────────────────── */
.pdv__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 14px 18px 0;
}
.pdv__tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #252640;
  border-radius: 7px;
  padding: 4px 10px;
  font-size: 12px;
  color: #a8aac5;
  font-weight: 500;
  white-space: nowrap;
}

/* ── Sections ────────────────────────────────────── */
.pdv__section {
  padding: 16px 18px;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.pdv__section:last-child { border-bottom: none; }

.pdv__section-title {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Description */
.pdv__desc {
  font-size: 13.5px;
  line-height: 1.6;
  color: #c4c6dc;
  white-space: pre-line;
}

/* Session card */
.pdv__session-card {
  background: #1e1f30;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 9px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.pdv__session-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pdv__session-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: #b0b3cc;
  font-weight: 500;
}
.pdv__session-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pdv__session-avatars {
  display: flex;
  align-items: center;
}
.pdv__session-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid #12131f;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  background: #2e3050;
  margin-left: -6px;
}
.pdv__session-avatar:first-child { margin-left: 0; }
.pdv__session-avatar--member { background: #7c3aed; }
.pdv__session-avatar--add {
  background: #252640;
  color: #5a5c78;
  font-size: 14px;
}

.pdv__join-btn {
  background: #4f46e5;
  color: #fff;
  border: none;
  padding: 6px 20px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
}
.pdv__join-btn:hover { background: #4338ca; }

.pdv__updated {
  font-size: 11.5px;
  color: #3e405a;
  margin-top: 8px;
}

/* ── Comments ────────────────────────────────────── */
.pdv__cmt-count {
  background: #252640;
  border-radius: 5px;
  padding: 1px 7px;
  font-size: 12px;
  color: #6b6d87;
  font-weight: 600;
}
.pdv__comments-list { display: flex; flex-direction: column; gap: 2px; }
.pdv__cmt {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255,255,255,0.04);
}
.pdv__cmt:last-child { border-bottom: none; }
.pdv__cmt-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
}
.pdv__cmt-body { flex: 1; min-width: 0; }
.pdv__cmt-header {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
}
.pdv__cmt-name {
  font-size: 13px;
  font-weight: 700;
  color: #e0e2f0;
}
.pdv__cmt-flag { font-size: 13px; }
.pdv__cmt-time {
  font-size: 11.5px;
  color: #3e405a;
  flex: 1;
}
.pdv__cmt-more {
  background: none;
  border: none;
  color: #3e405a;
  cursor: pointer;
  font-size: 14px;
  letter-spacing: 1px;
  padding: 0 2px;
}
.pdv__cmt-text {
  font-size: 13px;
  color: #c4c6dc;
  line-height: 1.4;
  margin-bottom: 5px;
}
.pdv__cmt-reply {
  background: none;
  border: none;
  color: #5a5c78;
  font-size: 11.5px;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
  transition: color 0.15s;
}
.pdv__cmt-reply:hover { color: #6366f1; }
.pdv__cmt-reply--danger:hover { color: #ef4444; }

.pdv__cmt-empty {
  font-size: 12.5px;
  color: #5a5c78;
  padding: 10px 0;
}

.pdv__cmt-edited {
  font-size: 11px;
  color: #3e405a;
  font-style: italic;
}

.pdv__cmt-text--deleted {
  font-style: italic;
  color: #5a5c78;
}

.pdv__cmt-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.pdv__cmt-like {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #5a5c78;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  transition: color 0.15s;
}
.pdv__cmt-like:hover { color: #ec4899; }
.pdv__cmt-like--active { color: #ec4899; }

.pdv__cmt-reply-quote {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: rgba(255,255,255,0.03);
  border-left: 2px solid #3e405a;
  border-radius: 4px;
  padding: 5px 8px;
  margin-bottom: 5px;
  font-size: 11.5px;
}
.pdv__cmt-reply-quote strong { color: #c4c6dc; font-size: 11px; }
.pdv__cmt-reply-quote span {
  color: #5a5c78;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pdv__cmt-edit-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}
.pdv__cmt-edit-input {
  flex: 1;
  background: #1e1f30;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 12.5px;
  color: #e0e2f0;
  font-family: inherit;
  outline: none;
}
.pdv__cmt-edit-save, .pdv__cmt-edit-cancel {
  background: none;
  border: none;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  padding: 4px 6px;
}
.pdv__cmt-edit-save { color: #6366f1; }
.pdv__cmt-edit-cancel { color: #5a5c78; }

.pdv__cmt-reply-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #1e1f30;
  border-left: 3px solid #6366f1;
  border-radius: 6px;
  padding: 8px 12px;
  margin-top: 12px;
  font-size: 12px;
}
.pdv__cmt-reply-preview strong { display: block; color: #c4c6dc; font-size: 11.5px; }
.pdv__cmt-reply-preview span {
  color: #5a5c78;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 320px;
}
.pdv__cmt-reply-preview button {
  background: none;
  border: none;
  color: #5a5c78;
  cursor: pointer;
  font-size: 13px;
  flex-shrink: 0;
}
.pdv__cmt-reply-preview button:hover { color: #fff; }

/* Comment input */
.pdv__cmt-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  background: #1e1f30;
  border-radius: 8px;
  padding: 4px 4px 4px 12px;
  border: 1px solid rgba(255,255,255,0.06);
}
.pdv__cmt-input {
  flex: 1;
  background: none;
  border: none;
  font-size: 13px;
  color: #c4c6dc;
  font-family: inherit;
  outline: none;
}
.pdv__cmt-input::placeholder { color: #3e405a; }
.pdv__cmt-send {
  background: none;
  border: none;
  color: #4f46e5;
  cursor: pointer;
  padding: 6px 8px;
  display: flex;
  align-items: center;
  border-radius: 6px;
  transition: background 0.15s;
}
.pdv__cmt-send:hover { background: rgba(79,70,229,0.15); }

/* ── Responsive ──────────────────────────────────── */
@media (max-width: 700px) {
  .pdv__layout {
    flex-direction: column;
  }

  .pdv__profile-panel {
    width: 100%;
    min-width: 0;
    flex-direction: row;
    justify-content: flex-start;
    gap: 14px;
    padding: 14px 16px;
  }

  .pdv__avatar {
    width: 56px;
    height: 56px;
    font-size: 20px;
    flex-shrink: 0;
  }

  .pdv__pname {
    text-align: left;
  }

  .pdv__pmeta {
    align-items: flex-start;
  }

  .pdv__chat-btn {
    width: auto;
    margin-top: 0;
    margin-left: auto;
    align-self: center;
    padding: 8px 16px;
  }

  .pdv__banner {
    height: 150px;
  }

  .pdv__section {
    padding: 14px 14px;
  }

  .pdv__cmt-reply-preview span,
  .pdv__cmt-reply-quote span {
    max-width: 100%;
  }
}

@media (max-width: 420px) {
  .pdv__profile-panel {
    flex-wrap: wrap;
  }

  .pdv__chat-btn {
    width: 100%;
    margin-left: 0;
  }

  .pdv__cmt-input {
    font-size: 16px;
  }
}
</style>
