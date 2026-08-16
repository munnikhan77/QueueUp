<template>
  <div class="admin-layout">
    <header class="admin-topbar">
      <NuxtLink to="/admin" class="admin-topbar__brand">
        <span class="admin-topbar__brand-icon">🛠️</span>
        <span>QueueUp <span class="admin-topbar__brand-tag">Admin</span></span>
      </NuxtLink>

      <div class="admin-topbar__actions">
        <NuxtLink to="/dashboard" class="admin-topbar__link">← Back to Dashboard</NuxtLink>
        <div class="admin-topbar__user">
          <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" alt="" class="admin-topbar__avatar admin-topbar__avatar--image" />
          <span v-else class="admin-topbar__avatar" :style="{ background: authStore.user?.avatarColor || '#6366f1' }">
            {{ authStore.user?.avatarInitial || 'A' }}
          </span>
          <span class="admin-topbar__username">{{ authStore.user?.username }}</span>
        </div>
        <button class="admin-topbar__logout" @click="handleLogout">Logout</button>
      </div>
    </header>

    <div class="admin-shell">
      <aside class="admin-sidebar">
        <nav class="admin-sidebar__nav">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="admin-sidebar__item"
            active-class="admin-sidebar__item--active"
            :exact="item.to === '/admin'"
          >
            <span class="admin-sidebar__icon" v-html="item.icon" />
            <span>{{ item.label }}</span>
          </NuxtLink>
        </nav>
      </aside>

      <main class="admin-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>' },
  { to: '/admin/users', label: 'Users', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
  { to: '/admin/games', label: 'Games', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/><rect x="2" y="6" width="20" height="12" rx="6"/></svg>' },
  { to: '/admin/blog', label: 'Blog', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' },
  { to: '/admin/faq', label: 'FAQ', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' },
]

async function handleLogout() {
  await authStore.logout()
  navigateTo('/login')
}
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
}

/* ── Top bar ─────────────────────────── */
.admin-topbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 24px;
  background: #090a0f;
  border-bottom: 1px solid var(--color-border);
}

.admin-topbar__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  text-decoration: none;
}

.admin-topbar__brand-icon {
  font-size: 18px;
}

.admin-topbar__brand-tag {
  color: var(--color-indigo);
}

.admin-topbar__actions {
  display: flex;
  align-items: center;
  gap: 18px;
}

.admin-topbar__link {
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.15s;
}

.admin-topbar__link:hover {
  color: var(--color-text);
}

.admin-topbar__user {
  display: flex;
  align-items: center;
  gap: 8px;
}

.admin-topbar__avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
}

.admin-topbar__avatar--image {
  object-fit: cover;
}

.admin-topbar__username {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}

.admin-topbar__logout {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s;
}

.admin-topbar__logout:hover {
  color: var(--color-text);
  border-color: rgba(239, 68, 68, 0.4);
  background: rgba(239, 68, 68, 0.08);
}

/* ── Shell (sidebar + content) ──────── */
.admin-shell {
  display: flex;
  gap: 20px;
  max-width: 1450px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  flex: 1;
}

.admin-sidebar {
  width: 200px;
  flex-shrink: 0;
}

.admin-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #11121a;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 10px;
  position: sticky;
  top: 80px;
}

.admin-sidebar__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  color: var(--color-text-muted);
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s;
}

.admin-sidebar__item:hover {
  color: var(--color-text);
  background: rgba(255, 255, 255, 0.04);
}

.admin-sidebar__item--active {
  color: #fff;
  background: var(--color-indigo);
}

.admin-sidebar__icon {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.admin-content {
  flex: 1;
  min-width: 0;
}

@media (max-width: 860px) {
  .admin-shell {
    flex-direction: column;
  }

  .admin-sidebar {
    width: 100%;
  }

  .admin-sidebar__nav {
    flex-direction: row;
    overflow-x: auto;
    position: static;
  }

  .admin-topbar__link {
    display: none;
  }
}
</style>
