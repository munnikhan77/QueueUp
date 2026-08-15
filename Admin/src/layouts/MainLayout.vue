<template>
  <q-layout view="lHh Lpr lFf">
    <!-- ── Top Bar ── -->
    <q-header class="admin-header">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="drawer = !drawer" class="admin-header__menu-btn" />
        <div class="admin-header__logo">
          <span class="admin-header__logo-icon">⚡</span>
          <span class="admin-header__logo-text">QueueUp <span class="admin-header__logo-badge">Admin</span></span>
        </div>
        <q-space />
        <div class="admin-header__right">
          <q-chip square class="admin-chip" color="green-9" text-color="white" icon="circle" size="sm">
            Backend Online
          </q-chip>
          <q-btn flat round dense icon="notifications" color="grey-4">
            <q-badge v-if="notificationCount > 0" color="red" floating>{{ notificationCount }}</q-badge>
          </q-btn>
          <q-avatar size="32px" class="admin-header__avatar" :style="{ background: '#7c3aed' }">
            {{ adminInitial }}
          </q-avatar>
          <span class="admin-header__username">{{ adminEmail }}</span>
          <q-btn flat round dense icon="logout" color="grey-5" @click="handleLogout" size="sm" />
        </div>
      </q-toolbar>
    </q-header>

    <!-- ── Sidebar ── -->
    <q-drawer v-model="drawer" show-if-above :width="240" class="admin-drawer">
      <div class="admin-drawer__inner">
        <div class="admin-drawer__section-label">OVERVIEW</div>
        <q-list dense>
          <q-item
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            exact
            clickable
            active-class="admin-nav--active"
            class="admin-nav-item"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" size="18px" />
            </q-item-section>
            <q-item-section>{{ item.label }}</q-item-section>
            <q-item-section side v-if="item.badge">
              <q-badge :color="item.badgeColor" :label="item.badge" />
            </q-item-section>
          </q-item>
        </q-list>

        <div class="admin-drawer__section-label" style="margin-top: 20px;">MANAGEMENT</div>
        <q-list dense>
          <q-item
            v-for="item in mgmtItems"
            :key="item.to"
            :to="item.to"
            exact
            clickable
            active-class="admin-nav--active"
            class="admin-nav-item"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" size="18px" />
            </q-item-section>
            <q-item-section>{{ item.label }}</q-item-section>
          </q-item>
        </q-list>

        <div class="admin-drawer__footer">
          <q-icon name="shield" size="14px" color="purple-4" />
          <span>Admin Panel v1.0</span>
        </div>
      </div>
    </q-drawer>

    <!-- ── Page Content ── -->
    <q-page-container class="admin-page-container">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../services/api.js'

const router = useRouter()
const drawer = ref(true)
const notificationCount = ref(0)

onMounted(async () => {
  if (localStorage.getItem('queueup_admin_token')) {
    try {
      const stats = await api.stats()
      notificationCount.value = stats.open_match_requests || 0
    } catch (e) {
      console.error('Failed to load notifications', e)
    }
  }
})

const adminEmail = computed(() => localStorage.getItem('queueup_admin_email') || 'admin')
const adminInitial = computed(() => (adminEmail.value[0] || 'A').toUpperCase())

const navItems = [
  { to: '/', icon: 'dashboard', label: 'Dashboard' },
  { to: '/activity', icon: 'timeline', label: 'Activity Log' },
]

const mgmtItems = [
  { to: '/users', icon: 'group', label: 'Users' },
  { to: '/profiles', icon: 'person_pin', label: 'Player Profiles' },
  { to: '/matches', icon: 'sports_esports', label: 'Match Requests' },
  { to: '/lobbies', icon: 'groups', label: 'Squad Lobbies & Invites' },
  { to: '/games', icon: 'gamepad', label: 'Games' },
  { to: '/contact', icon: 'mail', label: 'Contact Messages' },
  { to: '/terms', icon: 'gavel', label: 'Terms of Use' },
  { to: '/privacy', icon: 'privacy_tip', label: 'Privacy Policy' },
  { to: '/cookie-policy', icon: 'cookie', label: 'Cookie Policy' },
]

function handleLogout() {
  localStorage.removeItem('queueup_admin_token')
  localStorage.removeItem('queueup_admin_email')
  router.push('/login')
}
</script>

<style scoped>
/* ── Header ── */
.admin-header {
  background: #0e0e1a !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.admin-header__menu-btn {
  color: rgba(255,255,255,0.5) !important;
  margin-right: 8px;
}

.admin-header__logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.admin-header__logo-icon {
  font-size: 20px;
}

.admin-header__logo-text {
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.3px;
}

.admin-header__logo-badge {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #a78bfa;
  margin-left: 4px;
  vertical-align: middle;
  background: rgba(124,58,237,0.15);
  padding: 1px 6px;
  border-radius: 4px;
}

.admin-header__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.admin-header__avatar {
  font-size: 13px;
  font-weight: 700;
  color: #fff !important;
}

.admin-header__username {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
}

.admin-chip {
  font-size: 11px !important;
}

/* ── Drawer ── */
:deep(.q-drawer),
:deep(.q-drawer__content) {
  background: #0a0a12 !important;
  border-right: 1px solid rgba(255, 255, 255, 0.08) !important;
}

.admin-drawer__inner {
  padding: 16px 12px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #0a0a12;
}

.admin-drawer__section-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: rgba(255, 255, 255, 0.4);
  padding: 0 12px;
  margin-bottom: 8px;
  margin-top: 8px;
}

.admin-nav-item {
  border-radius: 10px;
  margin-bottom: 4px;
  color: rgba(255, 255, 255, 0.7) !important;
  font-size: 13.5px;
  font-weight: 600;
  min-height: 42px;
  transition: all 0.2s ease;
}

.admin-nav-item:hover {
  background: rgba(124, 58, 237, 0.15) !important;
  color: #fff !important;
}

.admin-nav--active {
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(99, 102, 241, 0.2)) !important;
  color: #c4b5fd !important;
  border: 1px solid rgba(167, 139, 250, 0.3);
}

.admin-drawer__footer {
  margin-top: auto;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: rgba(255,255,255,0.2);
}

/* ── Page Container ── */
.admin-page-container {
  background: #07070f;
  min-height: 100vh;
}
</style>
