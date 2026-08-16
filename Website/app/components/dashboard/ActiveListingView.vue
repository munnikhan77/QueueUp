<template>
  <div class="active-listing">
    <!-- Left Profile Sidebar -->
    <div class="active-listing__sidebar">
      <div class="active-listing__profile-card">
        <div class="active-listing__avatar-wrap">
          <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" alt="" class="active-listing__avatar active-listing__avatar--image" />
          <div v-else class="active-listing__avatar" :style="{ background: myAvatarColor }">{{ myAvatarInitial }}</div>
          <span class="active-listing__online-dot"></span>
        </div>
        <h3 class="active-listing__username">{{ myName }}</h3>
        <div class="active-listing__mic-status">
          <svg v-if="post?.micRequired" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
            <path d="M19 10v1a7 7 0 0 1-14 0v-1"/>
          </svg>
          <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="1" y1="1" x2="23" y2="23"/>
            <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
            <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
            <line x1="8" y1="23" x2="16" y2="23"/>
          </svg>
          {{ post?.micRequired ? 'Mic on' : 'Mic off' }}
        </div>

        <div v-if="post?.discordInviteUrl" class="active-listing__contacts">
          <span class="active-listing__contacts-label">Voice chat</span>
          <a :href="post.discordInviteUrl" target="_blank" rel="noopener noreferrer" class="active-listing__contact-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#5865F2">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            Connect
          </a>
        </div>
      </div>
    </div>

    <!-- Right Main Details Area -->
    <div class="active-listing__main">
      <!-- Hero Banner -->
      <div class="active-listing__hero">
        <img :src="artworkUrl" alt="Game Banner" class="active-listing__hero-img" />
        <div class="active-listing__hero-overlay"></div>

        <div class="active-listing__hero-top">
          <div class="active-listing__game-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H9v2H7v-2H5v-2h2V9h2v2h2v2zm4.5 1c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3-3c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
            </svg>
            {{ post?.game || 'Your game' }}
          </div>

          <div class="active-listing__hero-actions">
            <button class="active-listing__icon-btn" @click="$emit('back')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="9 14 4 9 9 4"/>
                <path d="M20 20v-7a4 4 0 0 0-4-4H4"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Content Container -->
      <div class="active-listing__content">
        <!-- Description Section -->
        <div class="active-listing__section">
          <h4 class="active-listing__section-title">Description</h4>
          <div class="active-listing__desc-box">
            {{ post?.message || 'Looking for teammates to play together!' }}
          </div>
        </div>

        <!-- Sessions Section -->
        <div class="active-listing__section">
          <div class="active-listing__section-header">
            <h4 class="active-listing__section-title">Sessions</h4>
          </div>

          <!-- Live Session Card -->
          <div class="active-listing__session-card">
            <div class="active-listing__session-top">
              <span v-if="post?.isLive" class="active-listing__live-badge">
                <span class="active-listing__live-dot"></span> LIVE
              </span>
              <span v-else class="active-listing__live-badge active-listing__live-badge--filled">FULL</span>
            </div>

            <div class="active-listing__session-body">
              <div class="active-listing__slots">
                <div
                  v-for="member in (post?.members || [])"
                  :key="member.userId"
                  class="active-listing__slot active-listing__slot--filled"
                  :style="{ background: member.color }"
                  :title="member.name"
                >{{ member.initial }}</div>
                <div v-for="n in emptySlots" :key="'empty-' + n" class="active-listing__slot active-listing__slot--empty">+</div>
              </div>
              <span class="active-listing__slot-count">{{ post?.spotsFilled || `0/${post?.maxPlayers || 3}` }}</span>
            </div>
          </div>

          <!-- Fill Your Squad Section -->
          <div class="active-listing__squad-box">
            <div class="active-listing__squad-header">
              <span class="active-listing__squad-title">Fill your squad</span>
            </div>

            <!-- Candidate List -->
            <div v-if="candidates.length" class="active-listing__candidates">
              <div v-for="candidate in candidates" :key="candidate.userId" class="active-listing__candidate">
                <div class="active-listing__candidate-left">
                  <div class="active-listing__candidate-avatar" :style="{ background: candidate.avatarColor }">{{ candidate.avatarInitial }}</div>
                  <div>
                    <div class="active-listing__candidate-name">{{ candidate.name }}</div>
                    <span class="active-listing__candidate-pill">{{ candidate.game }} · {{ candidate.rank }}</span>
                  </div>
                </div>
                <div class="active-listing__candidate-actions">
                  <button
                    class="active-listing__btn-invite"
                    :disabled="isInvited(candidate.userId)"
                    @click="inviteCandidate(candidate)"
                  >
                    {{ isInvited(candidate.userId) ? '✓ Invited' : '+ Invite' }}
                  </button>
                </div>
              </div>
            </div>
            <p v-else class="active-listing__no-candidates">No other players found yet — check back soon.</p>
          </div>
        </div>

        <!-- Comments Section -->
        <div class="active-listing__section">
          <h4 class="active-listing__section-title">
            Comments <span class="active-listing__badge">{{ commentsStore.countFor(apiId) }}</span>
          </h4>

          <div v-if="commentsStore.loadingByPost[apiId]" class="active-listing__cmt-empty">Loading comments…</div>
          <div v-else-if="comments.length === 0" class="active-listing__cmt-empty">No comments yet — start the conversation.</div>
          <div v-else class="active-listing__comments-list">
            <div v-for="cmt in comments" :key="cmt.id" class="active-listing__cmt">
              <div class="active-listing__cmt-avatar" :style="{ background: cmt.author.color }">{{ cmt.author.initial }}</div>
              <div class="active-listing__cmt-body">
                <div class="active-listing__cmt-header">
                  <span class="active-listing__cmt-name">{{ cmt.author.name }}</span>
                </div>
                <p v-if="cmt.isDeleted" class="active-listing__cmt-text active-listing__cmt-text--deleted">🚫 This comment was deleted</p>
                <p v-else class="active-listing__cmt-text">{{ cmt.body }}</p>
                <button
                  v-if="!cmt.isDeleted"
                  class="active-listing__cmt-like"
                  :class="{ 'active-listing__cmt-like--active': cmt.likedByMe }"
                  @click="commentsStore.toggleLike(apiId, cmt.id)"
                >
                  ❤ {{ cmt.likeCount || '' }}
                </button>
              </div>
            </div>
          </div>

          <div class="active-listing__comment-input-wrap">
            <button class="active-listing__emoji-btn">😀</button>
            <input
              type="text"
              v-model="commentText"
              placeholder="Comment..."
              class="active-listing__comment-input"
              @keyup.enter="postComment"
            />
            <button class="active-listing__send-btn" @click="postComment">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useProfileStore } from '~/stores/profile'
import { useDashboardStore } from '~/stores/dashboard'
import { useCommentsStore } from '~/stores/comments'

const props = defineProps<{
  post?: any
  artworkUrl?: string
}>()

defineEmits<{
  (e: 'back'): void
}>()

const authStore = useAuthStore()
const profileStore = useProfileStore()
const store = useDashboardStore()
const commentsStore = useCommentsStore()

// props.post.id is a client-side mock id assigned at creation time — the
// real backend match_request_id (needed for the comments API) is preserved
// separately as apiId once the post round-trips through the server (see
// stores/dashboard.ts#addLfgPost).
const apiId = computed(() => props.post?.apiId ?? 0)
const comments = computed(() => commentsStore.commentsByPost[apiId.value] || [])

function loadComments() {
  if (apiId.value) commentsStore.fetchComments(apiId.value)
}

const myName = computed(() => profileStore.profile.gamerTag || authStore.user?.username || 'You')
const myAvatarInitial = computed(() => myName.value.charAt(0).toUpperCase())
const myAvatarColor = computed(() => profileStore.profile.avatarColor || authStore.user?.avatarColor || '#0d9488')

const emptySlots = computed(() => {
  const total = props.post?.maxPlayers ?? 3
  const filled = props.post?.members?.length ?? 0
  return Math.max(0, total - filled)
})

// Real teammates (from the public profiles feed) who aren't already in this
// squad and aren't the host, to invite into the listing.
const candidates = computed(() => {
  const memberIds = new Set((props.post?.members || []).map((m: any) => String(m.userId)))
  const myId = authStore.user?.id
  return store.teammates
    .filter((t) => String(t.userId) !== String(myId) && !memberIds.has(String(t.userId)))
    .slice(0, 6)
    .map((t) => ({
      userId: t.userId,
      name: t.name,
      game: t.game,
      rank: t.rank,
      avatarInitial: t.avatarInitial,
      avatarColor: t.avatarColor,
    }))
})

function isInvited(userId: number | string) {
  return store.invitedPlayerIds.includes(userId)
}

function inviteCandidate(candidate: { userId: number | string; name: string }) {
  if (!props.post) return
  store.sendTeamInvite({
    recipientId: candidate.userId,
    recipientName: candidate.name,
    game: props.post.game,
    roleNeeded: props.post.roleNeeded || 'Flex',
    gameMode: props.post.gameMode || 'Ranked',
    message: props.post.message || 'Come join my squad!',
    micRequired: !!props.post.micRequired,
  })
}

onMounted(() => {
  if (!store.teammates.length) store.fetchPublicProfiles()
  loadComments()
})

watch(apiId, loadComments)

const commentText = ref('')

async function postComment() {
  const body = commentText.value.trim()
  if (!body || !apiId.value) return
  commentText.value = ''
  await commentsStore.postComment(apiId.value, body)
}
</script>

<style scoped>
/* ── Main Outer Grid Layout ───────────────────────────── */
.active-listing {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 16px;
  width: 100%;
  align-items: start;
}

@media (max-width: 900px) {
  .active-listing {
    grid-template-columns: 1fr;
  }
}

/* ── Sidebar Profile Card ────────────────────────────── */
.active-listing__sidebar {
  display: flex;
  flex-direction: column;
}

.active-listing__profile-card {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.active-listing__avatar-wrap {
  position: relative;
  margin-bottom: 12px;
}

.active-listing__avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #0d9488;
  color: #ffffff;
  font-size: 38px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.active-listing__avatar--image {
  object-fit: cover;
}

.active-listing__online-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #11121a;
}

.active-listing__username {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.active-listing__mic-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 24px;
}

.active-listing__contacts {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 16px;
}

.active-listing__contacts-label {
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.active-listing__contact-chip {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 4px 10px;
  font-size: 12px;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ── Main Content Area ───────────────────────────────── */
.active-listing__main {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Hero Banner */
.active-listing__hero {
  position: relative;
  width: 100%;
  height: 280px;
  background: #090a0f;
  overflow: hidden;
}

.active-listing__hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.active-listing__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(17,18,26,0.95) 100%);
}

.active-listing__hero-top {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}

.active-listing__game-chip {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
}

.active-listing__hero-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.active-listing__icon-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.active-listing__icon-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Content Container */
.active-listing__content {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.active-listing__section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.active-listing__section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.active-listing__section-title {
  font-size: 14px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  gap: 8px;
}

.active-listing__desc-box {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
}

.active-listing__btn-add-session {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.2s;
}

.active-listing__btn-add-session:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

/* Live Session Card */
.active-listing__session-card {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.active-listing__session-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.active-listing__live-badge {
  background: rgba(34, 197, 94, 0.12);
  border: 1px solid rgba(34, 197, 94, 0.25);
  border-radius: 12px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 700;
  color: #22c55e;
  display: flex;
  align-items: center;
  gap: 6px;
}

.active-listing__live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
}

.active-listing__live-badge--filled {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.5);
}

.active-listing__slot-count {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
}

.active-listing__no-candidates {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
  padding: 8px 0;
}

.active-listing__session-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.active-listing__slots {
  display: flex;
  align-items: center;
  gap: 8px;
}

.active-listing__slot {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.active-listing__slot--filled {
  background: #0ea5e9;
  color: #ffffff;
}

.active-listing__slot--empty {
  border: 1.5px dashed rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.3);
}

.active-listing__btn-manage {
  background: rgba(64, 68, 237, 0.15);
  border: 1px solid rgba(64, 68, 237, 0.4);
  border-radius: 6px;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 600;
  color: #818cf8;
  cursor: pointer;
  transition: all 0.2s;
}

.active-listing__btn-manage:hover {
  background: #4044ed;
  color: #ffffff;
}

/* Squad Section */
.active-listing__squad-box {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.active-listing__squad-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.active-listing__squad-title {
  font-size: 13.5px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
}

.active-listing__pagination {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.active-listing__pag-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  padding: 0 4px;
}

.active-listing__candidates {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.active-listing__candidate {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
}

.active-listing__candidate-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.active-listing__candidate-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  overflow: hidden;
}

.active-listing__candidate-avatar--yellow {
  background: #d97706;
}

.active-listing__candidate-avatar--cyan {
  background: #0d9488;
}

.active-listing__candidate-avatar--dark {
  background: #1e1f2b;
}

.active-listing__candidate-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.active-listing__candidate-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #ffffff;
}

.active-listing__candidate-pill {
  display: inline-block;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 2px 8px;
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
}

.active-listing__candidate-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.active-listing__btn-eye {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.18s;
}

.active-listing__btn-eye:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.active-listing__btn-invite {
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
}

.active-listing__btn-invite:hover {
  background: #3337db;
}

.active-listing__meta-footer {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.35);
  margin-top: 4px;
}

/* Comments Section */
.active-listing__badge {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2px 8px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
}

.active-listing__cmt-empty {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
  padding: 4px 0;
}

.active-listing__comments-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.active-listing__cmt {
  display: flex;
  gap: 10px;
}

.active-listing__cmt-avatar {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
}

.active-listing__cmt-body {
  min-width: 0;
  flex: 1;
}

.active-listing__cmt-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.active-listing__cmt-name {
  font-size: 12.5px;
  font-weight: 700;
  color: #ffffff;
}

.active-listing__cmt-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.45;
  margin-top: 2px;
  word-break: break-word;
}

.active-listing__cmt-text--deleted {
  color: rgba(255, 255, 255, 0.35);
  font-style: italic;
}

.active-listing__cmt-like {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  font-size: 11.5px;
  cursor: pointer;
  padding: 4px 0 0;
  transition: color 0.18s;
}

.active-listing__cmt-like:hover {
  color: #f87171;
}

.active-listing__cmt-like--active {
  color: #ef4444;
}

.active-listing__comment-input-wrap {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 6px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.active-listing__emoji-btn {
  background: transparent;
  border: none;
  font-size: 16px;
  cursor: pointer;
}

.active-listing__comment-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 13px;
  font-family: inherit;
}

.active-listing__send-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s;
}

.active-listing__send-btn:hover {
  color: #4044ed;
}

/* ── Responsive ─────────────────────────────────────── */
@media (max-width: 600px) {
  .active-listing__hero {
    height: 170px;
  }

  .active-listing__content {
    padding: 16px;
    gap: 18px;
  }

  .active-listing__profile-card {
    padding: 18px 14px;
  }

  .active-listing__avatar {
    width: 72px;
    height: 72px;
    font-size: 28px;
  }

  .active-listing__session-body {
    flex-wrap: wrap;
    gap: 10px;
  }

  .active-listing__candidate {
    flex-wrap: wrap;
    gap: 10px;
  }

  .active-listing__candidate-actions {
    width: 100%;
  }

  .active-listing__btn-invite {
    width: 100%;
    text-align: center;
  }

  .active-listing__comment-input {
    font-size: 16px;
  }
}
</style>
