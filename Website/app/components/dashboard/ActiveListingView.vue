<template>
  <div class="active-listing">
    <!-- Left Profile Sidebar -->
    <div class="active-listing__sidebar">
      <div class="active-listing__profile-card">
        <div class="active-listing__avatar-wrap">
          <div class="active-listing__avatar">P</div>
          <span class="active-listing__online-dot"></span>
        </div>
        <h3 class="active-listing__username">piku786</h3>
        <div class="active-listing__mic-status">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="1" y1="1" x2="23" y2="23"/>
            <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
            <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
            <line x1="8" y1="23" x2="16" y2="23"/>
          </svg>
          Mic off
        </div>

        <div class="active-listing__contacts">
          <span class="active-listing__contacts-label">Contacts</span>
          <div class="active-listing__contact-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#5865F2">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            piku786
          </div>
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
            {{ gameName || 'Apex Legends' }}
          </div>

          <div class="active-listing__hero-actions">
            <button class="active-listing__icon-btn" @click="$emit('back')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="9 14 4 9 9 4"/>
                <path d="M20 20v-7a4 4 0 0 0-4-4H4"/>
              </svg>
            </button>
            <button class="active-listing__icon-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="2"/>
                <circle cx="12" cy="12" r="2"/>
                <circle cx="12" cy="19" r="2"/>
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
            {{ description || 'CSE 405 Software Project Management - 2026 Summer 2 - Section B - IAUNPCSE 405 Software Project Management - 2026 Summer 2 - Section B - IAUNP' }}
          </div>
        </div>

        <!-- Sessions Section -->
        <div class="active-listing__section">
          <div class="active-listing__section-header">
            <h4 class="active-listing__section-title">Sessions</h4>
            <button class="active-listing__btn-add-session">+ Add new session</button>
          </div>

          <!-- Live Session Card -->
          <div class="active-listing__session-card">
            <div class="active-listing__session-top">
              <span class="active-listing__live-badge">
                <span class="active-listing__live-dot"></span> LIVE
              </span>
              <span class="active-listing__timer">59:56 left</span>
            </div>

            <div class="active-listing__session-body">
              <div class="active-listing__slots">
                <div class="active-listing__slot active-listing__slot--filled">P</div>
                <div class="active-listing__slot active-listing__slot--empty">+</div>
                <div class="active-listing__slot active-listing__slot--empty">+</div>
                <div class="active-listing__slot active-listing__slot--empty">+</div>
              </div>
              <button class="active-listing__btn-manage">Manage</button>
            </div>
          </div>

          <!-- Fill Your Squad Section -->
          <div class="active-listing__squad-box">
            <div class="active-listing__squad-header">
              <span class="active-listing__squad-title">Fill your squad</span>
              <div class="active-listing__pagination">
                <button class="active-listing__pag-btn">‹</button>
                <span>1/7</span>
                <button class="active-listing__pag-btn">›</button>
              </div>
            </div>

            <!-- Candidate List -->
            <div class="active-listing__candidates">
              <!-- Candidate 1 -->
              <div class="active-listing__candidate">
                <div class="active-listing__candidate-left">
                  <div class="active-listing__candidate-avatar active-listing__candidate-avatar--yellow">U</div>
                  <div>
                    <div class="active-listing__candidate-name">User6899</div>
                    <span class="active-listing__candidate-pill">0 in common</span>
                  </div>
                </div>
                <div class="active-listing__candidate-actions">
                  <button class="active-listing__btn-eye">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button class="active-listing__btn-invite" @click="toggleInvite(1)">
                    {{ invitedIds.includes(1) ? '✓ Invited' : '+ Invite' }}
                  </button>
                </div>
              </div>

              <!-- Candidate 2 -->
              <div class="active-listing__candidate">
                <div class="active-listing__candidate-left">
                  <div class="active-listing__candidate-avatar active-listing__candidate-avatar--cyan">U</div>
                  <div>
                    <div class="active-listing__candidate-name">User6896</div>
                    <span class="active-listing__candidate-pill">0 in common</span>
                  </div>
                </div>
                <div class="active-listing__candidate-actions">
                  <button class="active-listing__btn-eye">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button class="active-listing__btn-invite" @click="toggleInvite(2)">
                    {{ invitedIds.includes(2) ? '✓ Invited' : '+ Invite' }}
                  </button>
                </div>
              </div>

              <!-- Candidate 3 -->
              <div class="active-listing__candidate">
                <div class="active-listing__candidate-left">
                  <div class="active-listing__candidate-avatar active-listing__candidate-avatar--dark">
                    <img src="https://api.dicebear.com/7.x/bottts/svg?seed=SH1FT" alt="avatar" />
                  </div>
                  <div>
                    <div class="active-listing__candidate-name">SH1FT 🇫🇮</div>
                    <span class="active-listing__candidate-pill">0 in common</span>
                  </div>
                </div>
                <div class="active-listing__candidate-actions">
                  <button class="active-listing__btn-eye">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button class="active-listing__btn-invite" @click="toggleInvite(3)">
                    {{ invitedIds.includes(3) ? '✓ Invited' : '+ Invite' }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="active-listing__meta-footer">
            Updated 1 second ago · Next bump 2:59:47
          </div>
        </div>

        <!-- Comments Section -->
        <div class="active-listing__section">
          <h4 class="active-listing__section-title">
            Comments <span class="active-listing__badge">0</span>
          </h4>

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
import { ref } from 'vue'

defineProps<{
  gameName?: string
  description?: string
  artworkUrl?: string
}>()

defineEmits<{
  (e: 'back'): void
}>()

const commentText = ref('')
const invitedIds = ref<number[]>([])

function toggleInvite(id: number) {
  const index = invitedIds.value.indexOf(id)
  if (index > -1) invitedIds.value.splice(index, 1)
  else invitedIds.value.push(id)
}

function postComment() {
  if (commentText.value.trim()) {
    commentText.value = ''
  }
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

.active-listing__timer {
  font-size: 13px;
  font-weight: 600;
  color: #22c55e;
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
</style>
