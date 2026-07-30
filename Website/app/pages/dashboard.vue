<template>
  <div class="dashboard-page">
    <!-- Dashboard Navigation -->
    <DashboardNav
      :tabs="store.navTabs"
      :username="authStore.user?.username || 'Guest'"
      :avatar-initial="authStore.user?.avatarInitial || 'G'"
      :avatar-color="authStore.user?.avatarColor || '#6366f1'"
      :notification-count="3"
      @tab-click="store.setActiveTab"
      @logout="handleLogout"
    />

    <!-- Main Content -->
    <template v-if="store.navTabs.find(t => t.active)?.label === 'Dashboard'">
      <div class="dashboard-page__content">
      <!-- Left Column -->
      <div class="dashboard-page__main">
        <!-- Welcome Banner -->
        <DashboardWelcomeBanner
          :date="store.welcomeDate"
          :username="authStore.user?.username || 'Guest'"
          :subtitle="store.welcomeSubtitle"
          @discord="() => {}"
          @find-teammates="() => {}"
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
              <p class="dashboard-page__section-subtitle">Based on your Valorant · Diamond · NA profile</p>
            </div>
            <button class="dashboard-page__see-all">
              See all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
          <div class="dashboard-page__teammates-grid">
            <DashboardTeammateCard
              v-for="mate in store.teammates"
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
              @invite="() => {}"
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
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <h3 class="dashboard-page__invitations-title">Pending Invitations</h3>
            </div>
            <span class="dashboard-page__invitations-count">{{ store.invitations.length }}</span>
          </div>
          <DashboardInvitationCard
            v-for="inv in store.invitations"
            :key="inv.id"
            :name="inv.name"
            :message="inv.message"
            :tags="inv.tags"
            :time-ago="inv.timeAgo"
            :avatar-initial="inv.avatarInitial"
            :avatar-color="inv.avatarColor"
            @accept="() => {}"
            @decline="() => {}"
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
    </template>
    
    <template v-else-if="store.navTabs.find(t => t.active)?.label === 'Find Teammates'">
      <DashboardFindTeammatesView />
    </template>
    
    <template v-else>
      <div style="padding: 100px; text-align: center; color: rgba(255,255,255,0.5);">
        Coming soon...
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useDashboardStore } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'

const store = useDashboardStore()
const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  navigateTo('/')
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
