<template>
  <div class="dashboard-page">
    <!-- Dashboard Navigation -->
    <DashboardNav
      :tabs="store.navTabs"
      :username="activeGamerTag"
      :avatar-initial="activeAvatarInitial"
      :avatar-color="activeAvatarColor"
      :notification-count="store.receivedInvitations.filter(i => i.status === 'pending').length"
      @tab-click="handleTabClick"
      @logout="handleLogout"
    />

    <!-- Main Content: Find Teammates (Matchmaker View) -->
    <DashboardFindTeammatesView
      v-if="activeTab === 'Find Teammates'"
      @open-invite="openInviteModal"
    />

    <!-- Main Content: Dashboard Overview -->
    <div v-else-if="activeTab === 'Dashboard'" class="dashboard-page__content">
      <!-- Left Column -->
      <div class="dashboard-page__main">
        <!-- Welcome Banner -->
        <DashboardWelcomeBanner
          :date="store.welcomeDate"
          :username="activeGamerTag"
          :subtitle="activeSubtitle"
          @discord="() => {}"
          @find-teammates="() => store.setActiveTab('Find Teammates')"
        />

        <!-- Stats Grid -->
        <div class="dashboard-page__stats-grid">
          <DashboardStatsCard
            v-for="card in store.statsCards"
            :key="card.id"
            :icon="card.icon"
            :icon-bg-color="card.iconBgColor"
            :value="card.value"
            :value-color="card.valueColor"
            :label="card.label"
            :trend-direction="card.trendDirection"
            :trend-text="card.trendText"
            :show-badge="card.showBadge"
          />
        </div>

        <!-- Platform Activity Chart -->
        <DashboardPlatformActivityChart
          title="Platform Activity"
          subtitle="Players online vs in-game · Last 24 hours"
          legend-online="Online"
          legend-in-game="In Game"
          :data="store.chartData"
        />

        <!-- Recommended Teammates -->
        <div class="dashboard-page__teammates">
          <div class="dashboard-page__teammates-header">
            <div>
              <h3 class="dashboard-page__section-title">Recommended Teammates</h3>
              <p class="dashboard-page__section-subtitle">Based on your {{ profileStore.profile.primaryGame || 'Valorant' }} · {{ profileStore.profile.rank || 'Diamond' }} profile</p>
            </div>
            <button class="dashboard-page__see-all" @click="store.setActiveTab('Find Teammates')">
              See all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
          <div class="dashboard-page__teammates-grid">
            <DashboardTeammateCard
              v-for="mate in store.teammates.slice(0, 3)"
              :key="mate.id"
              :name="mate.name"
              :region="mate.region"
              :role="mate.role"
              :game="mate.game"
              :rank="mate.rank"
              :rank-color="mate.rankColor"
              :stars="mate.stars"
              :rating="mate.rating"
              :win-rate="mate.winRate"
              :avatar-initial="mate.avatarInitial"
              :avatar-color="mate.avatarColor"
              :is-invited="store.invitedPlayerIds.includes(mate.id)"
              @invite="openInviteModal(mate)"
            />
          </div>
        </div>
      </div>

      <!-- Right Sidebar -->
      <div class="dashboard-page__sidebar">
        <!-- Pending Invitations -->
        <div class="dashboard-page__invitations">
          <div class="dashboard-page__invitations-header">
            <div class="dashboard-page__invitations-title-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 16 14"/>
              </svg>
              <h3 class="dashboard-page__invitations-title">Pending Invitations</h3>
            </div>
            <span class="dashboard-page__invitations-count">{{ store.receivedInvitations.filter(i => i.status === 'pending').length }}</span>
          </div>
          <DashboardInvitationCard
            v-for="inv in store.receivedInvitations.filter(i => i.status === 'pending')"
            :key="inv.id"
            :name="inv.senderName"
            :message="inv.message"
            :tags="[
              { label: inv.game, color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.15)' },
              { label: inv.rank, color: '#a855f7', bgColor: 'rgba(168, 85, 247, 0.15)' },
              { label: inv.region, color: 'rgba(255,255,255,0.6)', bgColor: 'rgba(255,255,255,0.08)' },
            ]"
            :time-ago="inv.sentAgo"
            :avatar-initial="inv.avatarInitial"
            :avatar-color="inv.avatarColor"
            @accept="store.updateInvitationStatus(inv.id, 'accepted')"
            @decline="store.updateInvitationStatus(inv.id, 'declined')"
          />
        </div>

        <!-- Recent Activity -->
        <div class="dashboard-page__activity">
          <div class="dashboard-page__activity-header">
            <h3 class="dashboard-page__activity-title">Recent Activity</h3>
            <p class="dashboard-page__activity-subtitle">Your last 24 hours</p>
          </div>
          <div class="dashboard-page__activity-list">
            <DashboardActivityItem
              v-for="item in store.recentActivity"
              :key="item.id"
              :icon="item.icon"
              :icon-color="item.iconColor"
              :icon-bg-color="item.iconBgColor"
              :text="item.text"
              :time="item.time"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Fallback / Other Tabs -->
    <div v-else class="dashboard-page__content" style="padding: 40px; text-align: center; color: rgba(255,255,255,0.6);">
      <h2>{{ activeTab }}</h2>
      <p style="margin-top: 8px;">Section under active development.</p>
    </div>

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

    <!-- Toast Notification for Sent Invites -->
    <Transition name="toast">
      <div v-if="store.toastMessage" class="dashboard-page__toast">
        <div class="dashboard-page__toast-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <div>
          <div class="dashboard-page__toast-title">Invitation Sent!</div>
          <div class="dashboard-page__toast-sub">{{ store.toastMessage }}</div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useDashboardStore, type TeammateCard } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'
import { useProfileStore } from '~/stores/profile'
import DashboardSendInviteModal, { type TeammateRecipient } from '~/components/dashboard/SendInviteModal.vue'
import DashboardMatchLobbyModal from '~/components/dashboard/MatchLobbyModal.vue'

const store = useDashboardStore()
const authStore = useAuthStore()
const profileStore = useProfileStore()

const isInviteModalOpen = ref(false)
const selectedRecipient = ref<TeammateRecipient | null>(null)

const activeTab = computed(() => {
  return store.navTabs.find((t) => t.active)?.label || 'Find Teammates'
})

onMounted(() => {
  profileStore.init()
  store.fetchDashboard()
  store.fetchInvitations()
  store.fetchPublicProfiles()
})

function openInviteModal(mate: TeammateCard) {
  selectedRecipient.value = {
    id: mate.id,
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

function handleTabClick(label: string) {
  if (label === 'Edit Profile' || label === 'My Profile') {
    navigateTo('/profile/create')
  } else {
    store.setActiveTab(label)
  }
}

useHead({
  title: 'Dashboard — QueueUp',
})
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background: var(--color-bg);
}

.dashboard-page__content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  grid-template-columns: 1fr 340px;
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

/* ── Sidebar ─────────────────────────────── */
.dashboard-page__sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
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

/* ── Toast Notification ──────────────────── */
.dashboard-page__toast {
  position: fixed;
  top: 76px;
  right: 24px;
  z-index: 200;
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

/* ── Responsive ──────────────────────────── */
@media (max-width: 1024px) {
  .dashboard-page__content {
    grid-template-columns: 1fr;
  }

  .dashboard-page__teammates-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dashboard-page__stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .dashboard-page__teammates-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-page__stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dashboard-page__content {
    padding: 16px;
  }
}
</style>
