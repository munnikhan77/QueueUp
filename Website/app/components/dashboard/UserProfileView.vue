<template>
  <div class="user-profile">
    <!-- Left Profile Card -->
    <div class="user-profile__sidebar">
      <div class="user-profile__card">
        <button
          v-if="!isDetailed"
          class="user-profile__edit-btn"
          title="Edit Profile"
          @click="$emit('edit')"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>

        <div class="user-profile__avatar-wrap">
          <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" alt="" class="user-profile__avatar user-profile__avatar--image" />
          <div v-else class="user-profile__avatar">
            {{ avatarInitial || username?.charAt(0)?.toUpperCase() || 'U' }}
          </div>
          <span class="user-profile__online-dot"></span>
        </div>

        <h3 class="user-profile__name">{{ username || 'User6743' }}</h3>

        <!-- Default State: Games Tag -->
        <div v-if="!isDetailed" class="user-profile__games-section">
          <span class="user-profile__games-label">Games</span>
          <div class="user-profile__game-tag">
            <svg class="user-profile__apex-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="#ef4444">
              <path d="M12 2L2 22h20L12 2zm0 5l6.5 13h-13L12 7z"/>
            </svg>
            {{ activeListing?.game || 'Apex Legends' }}
          </div>
        </div>

        <!-- Detailed State: Mic & Language Meta -->
        <div v-else class="user-profile__detail-meta">
          <div class="user-profile__meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="1" y1="1" x2="23" y2="23"/>
              <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
              <path d="M17 11a5 5 0 0 1-7.78 4.2"/>
              <path d="M12 19v4M8 23h8"/>
            </svg>
            <span>Mic off</span>
          </div>
          <div class="user-profile__meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <span>Arabic</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Content Area -->
    <div class="user-profile__main">
      <!-- 1. OVERVIEW VIEW (IMAGE 1) -->
      <template v-if="!isDetailed">
        <div class="user-profile__header-row">
          <h2 class="user-profile__title">Activity</h2>
          <button class="user-profile__sort-btn" title="Sort Activity">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L13 16"/>
            </svg>
          </button>
        </div>

        <!-- Activity Card -->
        <div class="user-profile__activity-card">
          <div class="user-profile__activity-header">
            <div class="user-profile__activity-game-wrap">
              <svg class="user-profile__apex-icon-svg" width="15" height="15" viewBox="0 0 24 24" fill="#ef4444">
                <path d="M12 2L2 22h20L12 2zm0 5l6.5 13h-13L12 7z"/>
              </svg>
              <span class="user-profile__activity-game">{{ activeListing?.game || 'Apex Legends' }}</span>
              <span class="user-profile__activity-platform">{{ activeListing?.platform || 'Xbox' }}</span>
            </div>
          </div>

          <div class="user-profile__activity-body">
            <div class="user-profile__user-row">
              <div class="user-profile__small-avatar">
                <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" alt="" class="user-profile__small-avatar-img" />
                <template v-else>{{ avatarInitial || username?.charAt(0)?.toUpperCase() || 'U' }}</template>
                <span class="user-profile__small-online-dot"></span>
              </div>
              <div class="user-profile__user-info">
                <div class="user-profile__username">{{ username || 'User6743' }}</div>
                <div class="user-profile__mic-badge">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                    <line x1="12" y1="19" x2="12" y2="23"/>
                    <line x1="8" y1="23" x2="16" y2="23"/>
                  </svg>
                  <span>AR</span>
                </div>
              </div>
            </div>

            <div class="user-profile__post-box">
              {{ activeListing?.description || 'need a game partner' }}
            </div>
          </div>

          <div class="user-profile__activity-footer">
            <span class="user-profile__time-ago">{{ activeListing?.createdAtAgo || '2 days ago' }}</span>
            <button class="user-profile__btn-view" @click="isDetailed = true">
              View
            </button>
          </div>
        </div>
      </template>

      <!-- 2. DETAILED VIEW (IMAGE 2) -->
      <template v-else>
        <div class="user-profile__detail-container">
          <!-- Hero Image Banner Card -->
          <div class="user-profile__hero-banner">
            <img src="/images/apex_valkyrie_hero.png" alt="Apex Legends Valkyrie" class="user-profile__hero-img" />
            <div class="user-profile__hero-overlay"></div>

            <!-- Top Header Overlay Bar -->
            <div class="user-profile__hero-header">
              <div class="user-profile__game-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#ffffff" style="margin-right: 2px;">
                  <path d="M12 2L2 22h20L12 2zm0 5l6.5 13h-13L12 7z"/>
                </svg>
                <span>{{ activeListing?.game || 'Apex Legends' }}</span>
              </div>

              <div class="user-profile__hero-actions">
                <button class="user-profile__bump-btn">
                  Bump
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="19" x2="12" y2="5"/>
                    <polyline points="5 12 12 5 19 12"/>
                  </svg>
                </button>

                <button class="user-profile__icon-btn" title="Back to Activity" @click="isDetailed = false">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 14 4 9 9 4"/>
                    <path d="M20 20v-7a4 4 0 0 0-4-4H4"/>
                  </svg>
                </button>

                <button class="user-profile__icon-btn" title="Options">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="2"/>
                    <circle cx="12" cy="12" r="2"/>
                    <circle cx="12" cy="19" r="2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Detail Sections below Banner -->
          <div class="user-profile__detail-content">
            <!-- Description Section -->
            <div class="user-profile__detail-group">
              <h4 class="user-profile__group-title">Description</h4>
              <div class="user-profile__post-box">
                {{ activeListing?.description || 'need a game partner' }}
              </div>
            </div>

            <!-- Sessions Section -->
            <div class="user-profile__detail-group">
              <div class="user-profile__group-header">
                <h4 class="user-profile__group-title">Sessions</h4>
                <button class="user-profile__add-session-btn">
                  + Add new session
                </button>
              </div>

              <div class="user-profile__archived-row">
                <div class="user-profile__archived-left">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                  <span>Archived</span>
                </div>
                <span class="user-profile__count-badge">1</span>
              </div>

              <div class="user-profile__updated-text">
                Updated {{ activeListing?.createdAtAgo || '2 days ago' }}
              </div>
            </div>

            <!-- Comments Section -->
            <div class="user-profile__detail-group">
              <div class="user-profile__comments-header">
                <h4 class="user-profile__group-title">Comments</h4>
                <span class="user-profile__count-badge">0</span>
              </div>

              <div class="user-profile__comment-input-wrap">
                <button class="user-profile__emoji-btn" title="Emoji">😊</button>
                <input
                  v-model="commentText"
                  type="text"
                  placeholder="Comment..."
                  class="user-profile__comment-input"
                  @keyup.enter="handleSendComment"
                />
                <button class="user-profile__send-btn" title="Send" @click="handleSendComment">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDashboardStore } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()

defineProps<{
  username?: string
  avatarInitial?: string
  avatarBg?: string
}>()

defineEmits<{
  (e: 'edit'): void
}>()

const store = useDashboardStore()
const activeListing = computed(() => store.userListing)

const isDetailed = ref(false)
const commentText = ref('')

function handleSendComment() {
  if (!commentText.value.trim()) return
  store.toastMessage = 'Comment posted!'
  commentText.value = ''
  setTimeout(() => {
    store.toastMessage = ''
  }, 3000)
}
</script>

<style scoped>
/* ── Outer Layout ────────────────────────────────────── */
.user-profile {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 16px;
  width: 100%;
  align-items: start;
}

@media (max-width: 800px) {
  .user-profile {
    grid-template-columns: 1fr;
  }
}

/* ── Left Sidebar Profile Card ──────────────────────── */
.user-profile__sidebar {
  display: flex;
  flex-direction: column;
}

.user-profile__card {
  position: relative;
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.user-profile__edit-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  width: 28px;
  height: 28px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.18s;
}

.user-profile__edit-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
}

.user-profile__avatar-wrap {
  position: relative;
  margin-bottom: 16px;
  align-self: flex-start;
}

.user-profile__avatar--image {
  object-fit: cover;
}

.user-profile__avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #22c55e;
  color: #ffffff;
  font-size: 44px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-profile__online-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #22c55e;
  border: 2.5px solid #11121a;
}

.user-profile__name {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 16px;
}

.user-profile__games-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.user-profile__games-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
}

.user-profile__game-tag {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
}

/* Detailed sidebar metadata (Mic off, Arabic) */
.user-profile__detail-meta {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}

.user-profile__meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ── Right Content Area (Activity Overview) ─────────── */
.user-profile__header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.user-profile__title {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
}

.user-profile__sort-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.18s;
}

.user-profile__sort-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

/* Activity Card */
.user-profile__activity-card {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.user-profile__activity-header {
  padding: 14px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.user-profile__activity-game-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
}

.user-profile__activity-platform {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  font-weight: 400;
  margin-left: 2px;
}

.user-profile__activity-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.user-profile__user-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-profile__small-avatar {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #22c55e;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.user-profile__small-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-profile__small-online-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #11121a;
}

.user-profile__user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-profile__username {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

.user-profile__mic-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
}

.user-profile__post-box {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 13.5px;
  color: rgba(255, 255, 255, 0.85);
  min-height: 48px;
  display: flex;
  align-items: center;
}

.user-profile__activity-footer {
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-profile__time-ago {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
}

.user-profile__btn-view {
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 7px 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
}

.user-profile__btn-view:hover {
  background: #3337db;
}

/* ── Detailed View (Image 2) ───────────────────────── */
.user-profile__detail-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.user-profile__hero-banner {
  position: relative;
  width: 100%;
  height: 260px;
  border-radius: 14px;
  overflow: hidden;
  background: #0d0e15;
}

.user-profile__hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.user-profile__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(13, 14, 21, 0.6) 0%, rgba(13, 14, 21, 0.1) 40%, rgba(17, 18, 26, 0.95) 100%);
}

.user-profile__hero-header {
  position: absolute;
  top: 14px;
  left: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}

.user-profile__game-pill {
  background: rgba(17, 18, 26, 0.65);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 12.5px;
  font-weight: 600;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-profile__hero-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-profile__bump-btn {
  background: #5865f2;
  color: #ffffff;
  border: none;
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.18s;
}

.user-profile__bump-btn:hover {
  background: #4752c4;
}

.user-profile__icon-btn {
  background: rgba(17, 18, 26, 0.65);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.18s;
}

.user-profile__icon-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user-profile__detail-content {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.user-profile__detail-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.user-profile__group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-profile__group-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.user-profile__add-session-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  padding: 5px 12px;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.18s;
}

.user-profile__add-session-btn:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
}

.user-profile__archived-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
  padding: 4px 0;
}

.user-profile__archived-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-profile__count-badge {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-profile__updated-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.35);
}

.user-profile__comments-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-profile__comment-input-wrap {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 6px 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-profile__emoji-btn {
  background: transparent;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-profile__comment-input {
  flex: 1;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 13px;
  outline: none;
}

.user-profile__comment-input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.user-profile__send-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s;
}

.user-profile__send-btn:hover {
  color: #5865f2;
}

/* ── Responsive ─────────────────────────────────────── */
@media (max-width: 600px) {
  .user-profile__card {
    padding: 18px 14px;
  }

  .user-profile__hero-banner {
    height: 190px;
  }

  .user-profile__hero-header {
    flex-wrap: wrap;
    gap: 8px;
  }

  .user-profile__bump-btn span,
  .user-profile__bump-btn {
    font-size: 11.5px;
    padding: 5px 12px;
  }

  .user-profile__detail-content {
    padding: 16px;
  }

  .user-profile__activity-footer {
    flex-wrap: wrap;
    gap: 10px;
  }

  .user-profile__comment-input {
    font-size: 16px;
  }
}
</style>

