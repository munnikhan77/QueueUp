<template>
  <div class="dashboard-page">
    <!-- Top Navbar -->
    <DashboardNav
      :username="activeGamerTag"
      :avatar-initial="activeAvatarInitial"
      :avatar-color="activeAvatarColor"
      :notification-count="store.receivedInvitations.filter(i => i.status === 'pending').length"
      @tab-click="handleTabClick"
      @logout="handleLogout"
    />

    <!-- Dashboard Content Layout (Left Sidebar + Main Body) -->
    <div class="dashboard-page__layout">
      <!-- Left Vertical Sidebar -->
      <DashboardSidebar
        :tabs="store.navTabs"
        @tab-click="handleTabClick"
      />

      <!-- Page Body -->
      <main class="dashboard-page__body">

      <!-- HOME tab —— feed or post detail -->
      <div v-if="activeTab === 'Home'">

        <!-- Post Detail View (when a card is clicked) -->
        <DashboardPostDetailView
          v-if="selectedPost"
          :post="selectedPost"
          @back="selectedPost = null"
          @start-chat="handleStartChat"
        />

        <!-- Feed list (default) -->
        <div v-else class="dashboard-page__home-feed">
          <div class="dashboard-page__home-header">
            <div class="dashboard-page__home-title-row">
              <h2 class="dashboard-page__home-title">Hello, {{ activeGamerTag }}</h2>
              <!-- <div class="dashboard-page__home-actions">
                <button class="dashboard-page__create-post-btn" @click="showCreatePostModal = true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Create Post
                </button>
              </div> -->
            </div>

            <!-- Dynamic Search & Game Filter Bar -->
            <div class="dashboard-page__filter-bar">
              <div class="dashboard-page__search-box">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b6d87" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  type="text"
                  v-model="searchQuery"
                  placeholder="Search LFG posts, games, roles, or players..."
                  class="dashboard-page__search-input"
                />
                <button v-if="searchQuery" @click="searchQuery = ''" class="dashboard-page__clear-btn">✕</button>
              </div>

              <div class="dashboard-page__game-pills">
                <button
                  v-for="game in gameFilterOptions"
                  :key="game"
                  class="dashboard-page__game-pill"
                  :class="{ 'dashboard-page__game-pill--active': selectedGameFilter === game }"
                  @click="selectedGameFilter = game"
                >
                  {{ game }}
                </button>
              </div>
            </div>
          </div>

          <div class="dashboard-page__feed-list">
            <!-- Received Invitations -->
            <DashboardPostCard
              v-for="inv in store.receivedInvitations"
              :key="'inv-' + inv.id"
              :id="inv.id"
              badge-text="Received invitation"
              :game="inv.game || 'Apex Legends'"
              platform="PC"
              :is-live="true"
              :user-name="inv.senderName"
              :user-avatar-initial="inv.avatarInitial"
              :user-avatar-color="inv.avatarColor"
              :user-subtext="`${inv.rank || 'Diamond'} · ${inv.region || 'NA'}`"
              :message="inv.message || 'Sent you a squad game request!'"
              :tags="[
                { label: 'Experienced', icon: '🎮' },
                { label: 'Competitive', icon: '🏅' },
                { label: inv.roleNeeded || 'Flex', icon: '⚔️' },
                { label: inv.gameMode || 'Ranked', icon: '🎯' }
              ]"
              schedule-date="Today"
              duration="Live"
              spots-filled="1/3"
              :sent-time-ago="inv.sentAgo || 'Just now'"
              :comment-count="0"
              @view="handleViewPost"
            />

            <!-- Dynamic Recommended & Live API Posts -->
            <DashboardPostCard
              v-for="post in filteredPosts"
              :key="post.id"
              :id="post.id"
              :badge-text="post.badgeText"
              :game="post.game"
              :platform="post.platform"
              :is-live="post.isLive"
              :live-timer="post.liveTimer"
              :user-name="post.userName"
              :user-avatar-initial="post.userAvatarInitial"
              :user-avatar-color="post.userAvatarColor"
              :user-subtext="post.userSubtext"
              :message="post.message"
              :tags="post.tags"
              :schedule-date="post.scheduleDate"
              :duration="post.duration"
              :spots-filled="post.spotsFilled"
              :sent-time-ago="post.sentTimeAgo"
              :comment-count="post.commentCount"
              @view="handleViewPost"
            />

            <div v-if="filteredPosts.length === 0 && store.receivedInvitations.length === 0" class="dashboard-page__empty-posts">
              <p>No LFG posts match your current search or game filter.</p>
              <button @click="selectedGameFilter = 'All Games'; searchQuery = ''">Reset Filters</button>
            </div>
          </div>
        </div>

      </div>

      <!-- DISCOVER tab — full matchmaker view -->
      <DashboardFindTeammatesView
        v-else-if="activeTab === 'Discover'"
        @open-invite="openInviteModal"
      />

      <!-- CHATS tab -->
      <DashboardChatsView
        v-else-if="activeTab === 'Chats'"
        :open-chat-with="store.pendingChatPerson"
        @vue:mounted="store.clearPendingChatPerson()"
      />

      <!-- MY PROFILE tab -->
      <DashboardUserProfileView
        v-else-if="activeTab === 'My profile'"
        :username="activeGamerTag"
        :avatar-initial="activeAvatarInitial"
        :avatar-bg="activeAvatarColor"
        @edit="handleTabClick('Edit Profile')"
      />

      <!-- SETTINGS tab -->
      <DashboardSettingsView v-else-if="activeTab === 'Settings'" />

      <!-- Fallback -->
      <div v-else class="dashboard-page__placeholder">
        <h2 class="dashboard-page__placeholder-title">{{ activeTab }}</h2>
        <p class="dashboard-page__placeholder-sub">Section under active development.</p>
      </div>
    </main>
    </div>

    <!-- Footer -->
    <AppFooter />

    <!-- Send Invite Modal -->
    <DashboardSendInviteModal
      :is-open="isInviteModalOpen"
      :recipient="selectedRecipient"
      @close="isInviteModalOpen = false"
      @send="handleSendInvite"
    />

    <!-- Game Match Launch Lobby Modal -->
    <DashboardMatchLobbyModal
      :is-open="!!store.activeLobby"
      :lobby="store.activeLobby"
      @close="store.closeLobby()"
    />

    <!-- Create LFG Post Modal -->
    <Teleport to="body">
      <div v-if="showCreatePostModal" class="cpm-overlay" @click.self="showCreatePostModal = false">
        <div class="cpm-modal">
          <div class="cpm-header">
            <h3>Publish LFG Post</h3>
            <button @click="showCreatePostModal = false" class="cpm-close">✕</button>
          </div>
          <form @submit.prevent="submitCreatePost" class="cpm-body">
            <div class="cpm-field">
              <label>Select Game</label>
              <select v-model="newPostForm.game" class="cpm-select">
                <option v-for="game in catalogGames" :key="game.id" :value="game.name">{{ game.name }}</option>
              </select>
            </div>

            <div class="cpm-row">
              <div class="cpm-field">
                <label>Role Needed</label>
                <input type="text" v-model="newPostForm.roleNeeded" placeholder="e.g. Controller, Flex, Duelist" class="cpm-input" required />
              </div>
              <div class="cpm-field">
                <label>Game Mode</label>
                <input type="text" v-model="newPostForm.gameMode" placeholder="e.g. Ranked BR, Competitive" class="cpm-input" required />
              </div>
            </div>

            <div class="cpm-field">
              <label>LFG Description / Message</label>
              <textarea v-model="newPostForm.message" placeholder="Describe what kind of teammates you are looking for..." class="cpm-textarea" rows="3" required></textarea>
            </div>

            <div class="cpm-row">
              <div class="cpm-field">
                <label>Region</label>
                <input type="text" v-model="newPostForm.region" class="cpm-input" required />
              </div>
              <div class="cpm-checkbox-field">
                <label>
                  <input type="checkbox" v-model="newPostForm.micRequired" />
                  Mic Required 🎙️
                </label>
              </div>
            </div>

            <div class="cpm-footer">
              <button type="button" @click="showCreatePostModal = false" class="cpm-cancel-btn">Cancel</button>
              <button type="submit" class="cpm-submit-btn">Publish LFG Post</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Toast Notification -->
    <Transition name="toast">
      <div v-if="store.toastMessage" class="dashboard-page__toast">
        <div class="dashboard-page__toast-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <div>
          <div class="dashboard-page__toast-title">Notification</div>
          <div class="dashboard-page__toast-sub">{{ store.toastMessage }}</div>
        </div>
      </div>
    </Transition>

    <!-- Welcome Onboarding Modal -->
    <DashboardWelcomeModal
      :show="showWelcomeModal"
      @close="showWelcomeModal = false"
      @open-create-post="showWelcomeModal = false; showCreatePostModal = true"
      @open-edit-profile="showWelcomeModal = false; handleTabClick('Edit Profile')"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import { useDashboardStore, type TeammateCard } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'
import { useProfileStore } from '~/stores/profile'
import DashboardSendInviteModal, { type TeammateRecipient } from '~/components/dashboard/SendInviteModal.vue'
import DashboardMatchLobbyModal from '~/components/dashboard/MatchLobbyModal.vue'
import DashboardPostDetailView from '~/components/dashboard/PostDetailView.vue'
import DashboardWelcomeModal from '~/components/dashboard/WelcomeModal.vue'

// Which dashboard tab this page instance represents — each tab now lives at
// its own route (/dashboard, /discover, /chat, /settings, /my-profile), so
// the owning page passes its label in here instead of the store tracking it
// on its own.
const props = defineProps<{ tab: string }>()

const store = useDashboardStore()
const authStore = useAuthStore()
const profileStore = useProfileStore()
const route = useRoute()

// Set synchronously (not in onMounted) so the very first render already
// highlights the right nav tab and shows the right content — no flash of
// the previous tab left over from before navigation.
store.setActiveTab(props.tab)

const isInviteModalOpen = ref(false)
const selectedRecipient = ref<TeammateRecipient | null>(null)
const selectedPost = ref<any>(null)
const showWelcomeModal = ref(false)

// Games catalog — single source shared by the filter pills below and the
// Create Post modal's game select (one fetch, both consumers).
const { games: catalogGames } = useGames()

// Dynamic Search & Filters for Home Feed
const searchQuery = ref('')
const selectedGameFilter = ref('All Games')
const gameFilterOptions = computed(() => ['All Games', ...catalogGames.value.map(g => g.name)])

// Create Post Modal State
const showCreatePostModal = ref(false)
const newPostForm = reactive({
  game: 'Apex Legends',
  roleNeeded: 'Flex',
  gameMode: 'Ranked BR',
  message: '',
  micRequired: true,
  region: 'NA',
})

const activeTab = computed(() => {
  return store.navTabs.find((t) => t.active)?.label || 'Home'
})

// Dynamic filtered posts for Home Feed
const filteredPosts = computed(() => {
  return store.recommendedPosts.filter((post) => {
    // Game filter
    if (selectedGameFilter.value !== 'All Games' && post.game.toLowerCase() !== selectedGameFilter.value.toLowerCase()) {
      return false
    }

    // Search query filter
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim()
      const matchName = post.userName.toLowerCase().includes(q)
      const matchMsg = post.message.toLowerCase().includes(q)
      const matchGame = post.game.toLowerCase().includes(q)
      const matchTag = post.tags?.some((t) => t.label.toLowerCase().includes(q))
      return matchName || matchMsg || matchGame || matchTag
    }

    return true
  })
})

onMounted(() => {
  profileStore.init()

  // Only fetch once — every tab now mounts this component fresh on its own
  // route, and re-hitting these on every tab switch would be wasteful.
  if (!store.initialized) {
    store.initialized = true
    store.fetchDashboard()
    store.fetchInvitations()
    store.fetchPublicProfiles()
    store.fetchLfgPosts()
  }

  if (route.query.newUser === 'true' || route.query.social_auth) {
    showWelcomeModal.value = true
  }
})

async function submitCreatePost() {
  if (!newPostForm.message.trim()) return

  const created = await store.addLfgPost({
    game: newPostForm.game,
    gameMode: newPostForm.gameMode,
    roleNeeded: newPostForm.roleNeeded,
    message: newPostForm.message.trim(),
    micRequired: newPostForm.micRequired,
    region: newPostForm.region,
  })

  if (created) {
    // Reset form & close modal only once it's actually saved.
    newPostForm.message = ''
    showCreatePostModal.value = false
  }
}

function openInviteModal(mate: TeammateCard) {
  selectedRecipient.value = {
    id: mate.userId,
    name: mate.name,
    region: mate.region,
    role: mate.role,
    game: mate.game,
    rank: mate.rank,
    rankColor: mate.rankColor,
    winRate: mate.winRate,
    avatarInitial: mate.avatarInitial,
    avatarColor: mate.avatarColor,
  }
  isInviteModalOpen.value = true
}

function handleSendInvite(payload: {
  recipientId: number | string
  recipientName: string
  game: string
  roleNeeded: string
  gameMode: string
  message: string
  micRequired: boolean
}) {
  store.sendTeamInvite(payload)
}

const activeGamerTag = computed(() => {
  return profileStore.profile.gamerTag || authStore.user?.username || 'Guest'
})

const activeAvatarInitial = computed(() => {
  return activeGamerTag.value.charAt(0).toUpperCase()
})

const activeAvatarColor = computed(() => {
  return profileStore.profile.avatarColor || authStore.user?.avatarColor || '#6366f1'
})

const activeSubtitle = computed(() => {
  const p = profileStore.profile
  const reg = p.region ? p.region.replace(/\s*\([^)]*\)/, '') : 'NA'
  return `${p.primaryGame || 'Valorant'} · ${p.rank || 'Diamond'} · ${reg} · Status: ${p.status || 'Looking for Squad'}`
})

function handleLogout() {
  authStore.logout()
  navigateTo('/')
}

// Every dashboard tab now lives at its own top-level route.
const TAB_ROUTES: Record<string, string> = {
  'Home': '/dashboard',
  'Discover': '/discover',
  'Chats': '/chat',
  'Settings': '/settings',
  'My profile': '/my-profile',
}

function handleTabClick(label: string) {
  if (label === 'Edit Profile') {
    navigateTo('/profile/create')
    return
  }
  const path = TAB_ROUTES[label]
  if (path) navigateTo(path)
}

function handleViewPost(postId: string | number) {
  // Check received invitations first
  const inv = store.receivedInvitations.find((i) => i.id === postId || i.id.toString() === postId.toString())
  if (inv) {
    selectedPost.value = {
      id: inv.id,
      game: inv.game || 'Apex Legends',
      platform: 'PC',
      userName: inv.senderName,
      userAvatarInitial: inv.avatarInitial,
      userAvatarColor: inv.avatarColor,
      userSubtext: inv.region || 'EN',
      message: inv.message || 'Looking for teammates!',
      tags: [
        { label: 'Experienced', icon: '🎮' },
        { label: 'Competitive', icon: '🏅' },
        { label: inv.roleNeeded || 'Flex', icon: '⚔️' },
        { label: inv.gameMode || 'Ranked', icon: '🎯' },
      ],
      scheduleDate: 'Today',
      duration: '2h',
      spotsFilled: '1/3',
      sentTimeAgo: inv.sentAgo || 'Just now',
      commentCount: 0,
    }
    return
  }

  // Check recommended posts — pass the real reactive store item directly
  // (not a copy) so join/leave updates from the store flow straight through
  // to the detail view and session modal while they're open.
  const post = store.recommendedPosts.find((p) => p.id === postId)
  if (post) {
    selectedPost.value = post
  }
}

function handleStartChat(person: { userId: number | string; name: string; initial: string; avatarBg?: string }) {
  store.setPendingChatPerson(person)
  navigateTo('/chat')
}
</script>

<style scoped>
/* ── Page shell ─────────────────────────── */
.dashboard-page {
  min-height: 100vh;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
}

/* ── Home Feed ─────────────────────────── */
/* Bounded to the viewport (minus the sticky top nav + this layout's own
   padding, same 80px nav allowance the sidebar uses below) so the feed
   list scrolls in its own region instead of the whole page — the title,
   search box, and filter pills stay in view while you scroll posts. */
.dashboard-page__home-feed {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 660px;
  width: 100%;
  padding: 4px 0;
  height: calc(100vh - 80px - 32px);
}

.dashboard-page__home-header {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 8px;
  width: 100%;
  flex-shrink: 0;
}

.dashboard-page__home-title {
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.2px;
}

.dashboard-page__feed-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 4px 12px 0;
}

/* ── Dashboard Layout (Sidebar + Body) ─── */
.dashboard-page__layout {
  display: flex;
  gap: 16px;
  padding: 16px 20px;
  max-width: 1450px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
}

/* ── Body ──────────────── */
.dashboard-page__body {
  flex: 1;
  min-width: 0;
}

/* ── Content grid ───────────────────────── */
.dashboard-page__content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}

/* ── Main Column ─────────────────────────── */
.dashboard-page__main {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ── Stats Grid ──────────────────────────── */
.dashboard-page__stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

/* ── Teammates Section ───────────────────── */
.dashboard-page__teammates {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 20px 24px;
}

.dashboard-page__teammates-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
}

.dashboard-page__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.dashboard-page__section-subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.dashboard-page__see-all {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-indigo);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.dashboard-page__see-all:hover {
  color: var(--color-primary-light);
}

.dashboard-page__teammates-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

/* ── Sidebar (Right Panel) ─────────────────── */
.dashboard-page__sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 14px;
  min-height: calc(100vh - 110px);
  padding: 16px;
}

/* ── Invitations ─────────────────────────── */
.dashboard-page__invitations {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.dashboard-page__invitations-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 0;
}

.dashboard-page__invitations-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dashboard-page__invitations-title {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.dashboard-page__invitations-count {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── Recent Activity ─────────────────────── */
.dashboard-page__activity {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 16px;
}

.dashboard-page__activity-header {
  margin-bottom: 8px;
}

.dashboard-page__activity-title {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.dashboard-page__activity-subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.35);
}

.dashboard-page__activity-list {
  display: flex;
  flex-direction: column;
}

/* ── Placeholder (Chats / Settings) ─────── */
.dashboard-page__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 60vh;
  text-align: center;
  padding: 40px;
}

.dashboard-page__placeholder-icon {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.2);
  margin-bottom: 8px;
}

.dashboard-page__placeholder-title {
  font-size: 22px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.8);
}

.dashboard-page__placeholder-sub {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.35);
  max-width: 340px;
}

/* ── Toast Notification ──────────────────── */
.dashboard-page__toast {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 400;
  background: rgba(17, 24, 39, 0.95);
  border: 1px solid rgba(16, 185, 129, 0.4);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(16, 185, 129, 0.2);
  border-radius: 12px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  backdrop-filter: blur(10px);
}

.dashboard-page__toast-title {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

.dashboard-page__toast-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

/* ── Dynamic Home Feed Header & Actions ──────────────── */
.dashboard-page__home-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.dashboard-page__home-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dashboard-page__create-post-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #6366f1;
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, transform 0.1s;
}
.dashboard-page__create-post-btn:hover {
  background: #4f46e5;
  transform: translateY(-1px);
}

/* ── Dynamic Filter & Search Bar ───────────────────── */
.dashboard-page__filter-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.dashboard-page__search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #161728;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 9px;
  padding: 8px 14px;
  width: 100%;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.dashboard-page__search-box:focus-within {
  border-color: rgba(64, 68, 237, 0.55);
  box-shadow: 0 0 0 3px rgba(64, 68, 237, 0.14);
}

.dashboard-page__search-input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 13.5px;
  font-family: inherit;
}

.dashboard-page__search-input::placeholder {
  color: #5a5c78;
}

.dashboard-page__clear-btn {
  background: none;
  border: none;
  color: #6b6d87;
  cursor: pointer;
  font-size: 13px;
}

.dashboard-page__game-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  /* Restyling this scrollbar consistently isn't possible across browsers
     (Chromium honors ::-webkit-scrollbar; Firefox/Windows ignores it and
     falls back to a full-size native bar with arrow buttons instead). A
     pill row like this doesn't need a visible scrollbar to be usable —
     the trailing pill is already cut off at the edge as a scroll hint —
     so hide it outright everywhere instead of chasing per-browser styles. */
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.dashboard-page__game-pills::-webkit-scrollbar {
  display: none;
}

.dashboard-page__game-pill {
  background: #161728;
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #8b8ea8;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: all 0.15s;
}

.dashboard-page__game-pill:hover {
  color: #ffffff;
  background: #1e1f35;
}

.dashboard-page__game-pill--active {
  background: #4044ed;
  color: #ffffff;
  border-color: #4044ed;
}

.dashboard-page__empty-posts {
  text-align: center;
  padding: 40px 20px;
  background: #161728;
  border-radius: 12px;
  color: #6b6d87;
  font-size: 14px;
}

.dashboard-page__empty-posts button {
  margin-top: 12px;
  background: #252640;
  border: none;
  color: #c4c6dc;
  padding: 6px 16px;
  border-radius: 7px;
  cursor: pointer;
}

/* ── Create LFG Post Modal (CPM) ───────────────────── */
.cpm-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.cpm-modal {
  background: #161728;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
  overflow: hidden;
}

.cpm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: #121320;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.cpm-header h3 {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.cpm-close {
  background: none;
  border: none;
  color: #6b6d87;
  font-size: 16px;
  cursor: pointer;
}

.cpm-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cpm-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.cpm-field label {
  font-size: 12px;
  font-weight: 600;
  color: #a8aac5;
}

.cpm-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.cpm-input,
.cpm-select,
.cpm-textarea {
  background: #20213a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 9px 12px;
  color: #ffffff;
  font-size: 13.5px;
  font-family: inherit;
  outline: none;
}

.cpm-select option {
  background: #161728;
  color: #ffffff;
}

.cpm-textarea {
  resize: vertical;
}

.cpm-checkbox-field label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #c4c6dc;
  cursor: pointer;
}

.cpm-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
}

.cpm-cancel-btn {
  background: #252640;
  border: none;
  color: #a8aac5;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
}

.cpm-submit-btn {
  background: #6366f1;
  border: none;
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
}
.cpm-submit-btn:hover {
  background: #4f46e5;
}

/* ── Responsive ─────────────────────────── */
@media (max-width: 768px) {
  .dashboard-page__layout {
    padding: 12px 12px calc(72px + env(safe-area-inset-bottom));
    gap: 0;
  }

  .dashboard-page__home-feed {
    height: calc(100vh - 80px - 12px - 72px - env(safe-area-inset-bottom));
  }

  .dashboard-page__home-title {
    font-size: 19px;
  }

  .dashboard-page__toast {
    top: 12px;
    right: 12px;
    left: 12px;
    padding: 12px 14px;
  }

  .cpm-overlay {
    padding: 0;
    align-items: flex-end;
  }

  .cpm-modal {
    max-width: 100%;
    border-radius: 14px 14px 0 0;
    max-height: 90vh;
    overflow-y: auto;
  }

  .cpm-row {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
  }
}

@media (max-width: 480px) {
  .dashboard-page__layout {
    padding: 10px 10px calc(68px + env(safe-area-inset-bottom));
  }

  .dashboard-page__home-feed {
    height: calc(100vh - 80px - 10px - 68px - env(safe-area-inset-bottom));
  }

  .dashboard-page__search-input {
    font-size: 16px;
  }

  .dashboard-page__home-title {
    font-size: 18px;
  }
}
</style>
