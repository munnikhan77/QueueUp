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
            <span class="pdv__cmt-count">{{ comments.length }}</span>
          </h4>

          <div class="pdv__comments-list">
            <div v-for="(cmt, i) in comments" :key="i" class="pdv__cmt">
              <div class="pdv__cmt-avatar" :style="{ background: cmt.color }">{{ cmt.initial }}</div>
              <div class="pdv__cmt-body">
                <div class="pdv__cmt-header">
                  <span class="pdv__cmt-name">{{ cmt.name }}</span>
                  <span class="pdv__cmt-flag">{{ cmt.flag }}</span>
                  <span class="pdv__cmt-time">{{ cmt.time }}</span>
                  <button class="pdv__cmt-more">···</button>
                </div>
                <p class="pdv__cmt-text">{{ cmt.text }}</p>
                <button class="pdv__cmt-reply">↩ Reply</button>
              </div>
            </div>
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
import { ref, computed } from 'vue'
import { useDashboardStore } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'

const store = useDashboardStore()
const authStore = useAuthStore()

interface PostData {
  id: string | number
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

const comments = ref([
  { name: 'jandon96', initial: 'J', color: '#7c3aed', flag: '🇷🇺', time: '4 days ago', text: 'слыш' },
  { name: 'jandon96', initial: 'J', color: '#7c3aed', flag: '🇷🇺', time: '4 days ago', text: 'добавь в дисе jandon96' },
  { name: 'LMD', initial: 'L', color: '#0ea5e9', flag: '', time: '2 days ago', text: 'GG, looking for a squad too!' },
])

function postComment() {
  if (!newComment.value.trim()) return
  comments.value.push({
    name: 'You',
    initial: 'Y',
    color: '#4f46e5',
    flag: '',
    time: 'Just now',
    text: newComment.value.trim(),
  })
  store.addPostComment(props.post.id)
  newComment.value = ''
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
</style>
