<template>
  <header class="header">
    <nav class="header__nav container">
      <!-- Logo -->
      <NuxtLink to="/" class="header__logo">
        <div class="header__logo-icon">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 5L3 15L7 25" stroke="url(#h1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14 5L10 15L14 25" stroke="url(#h2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 5L17 15L21 25" stroke="url(#h3)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
              <linearGradient id="h1" x1="3" y1="5" x2="7" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#7C3AED"/>
                <stop offset="100%" stop-color="#6366F1"/>
              </linearGradient>
              <linearGradient id="h2" x1="10" y1="5" x2="14" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6366F1"/>
                <stop offset="100%" stop-color="#06B6D4"/>
              </linearGradient>
              <linearGradient id="h3" x1="17" y1="5" x2="21" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#06B6D4"/>
                <stop offset="100%" stop-color="#10B981"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span class="header__logo-text">QueueUp</span>
      </NuxtLink>

      <!-- Desktop Nav -->
      <ul class="header__links">
        <li v-for="link in store.navLinks" :key="link.href">
          <a :href="link.href" class="header__link">{{ link.label }}</a>
        </li>
      </ul>

      <!-- Desktop Actions -->
      <div class="header__actions">
        <NuxtLink to="/login" class="header__btn-signin">Sign In</NuxtLink>
        <NuxtLink to="/signup" class="header__btn-cta">Get Started Free</NuxtLink>
      </div>

      <!-- Mobile Toggle -->
      <button
        class="header__mobile-toggle"
        :class="{ 'header__mobile-toggle--open': store.mobileMenuOpen }"
        @click="store.toggleMobileMenu"
        aria-label="Toggle menu"
      >
        <span class="header__burger-line"></span>
        <span class="header__burger-line"></span>
        <span class="header__burger-line"></span>
      </button>
    </nav>

    <!-- Mobile Menu -->
    <div class="header__mobile-menu" :class="{ 'header__mobile-menu--open': store.mobileMenuOpen }">
      <a
        v-for="link in store.navLinks"
        :key="link.href"
        :href="link.href"
        class="header__mobile-link"
        @click="store.closeMobileMenu"
      >
        {{ link.label }}
      </a>
      <div class="header__mobile-actions">
<<<<<<< HEAD
        <NuxtLink to="/login" class="header__btn-signin" @click="store.closeMobileMenu">Sign In</NuxtLink>
        <NuxtLink to="/signup" class="header__btn-cta" @click="store.closeMobileMenu">Get Started Free</NuxtLink>
=======
        <button class="header__btn-signin">Sign In</button>
        <button class="header__btn-cta">Get Started Free</button>
>>>>>>> origin/main
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useHeaderStore } from '~/stores/header'

const store = useHeaderStore()
</script>

<style scoped>
/* ── Header Shell ──────────────────────────── */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(10, 10, 15, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

/* ── Nav ───────────────────────────────────── */
.header__nav {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

/* ── Logo ──────────────────────────────────── */
.header__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.header__logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.header__logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.3px;
}

/* ── Nav Links ─────────────────────────────── */
.header__links {
  display: flex;
  align-items: center;
  gap: 32px;
  list-style: none;
  flex: 1;
  justify-content: center;
}

.header__link {
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  transition: color 0.2s ease;
}

.header__link:hover {
  color: #ffffff;
}

/* ── Actions ───────────────────────────────── */
.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.header__btn-signin {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  padding: 8px 14px;
  transition: color 0.2s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}

.header__btn-signin:hover {
  color: #ffffff;
}

.header__btn-cta {
  background: linear-gradient(135deg, #7c3aed, #6366f1);
  border: none;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 9px 18px;
  border-radius: 8px;
  transition: all 0.2s ease;
  letter-spacing: 0.1px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}

.header__btn-cta:hover {
  background: linear-gradient(135deg, #6d28d9, #4f46e5);
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(124, 58, 237, 0.45);
}

/* ── Mobile Toggle ─────────────────────────── */
.header__mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.header__burger-line {
  display: block;
  width: 22px;
  height: 2px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.header__mobile-toggle--open .header__burger-line:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.header__mobile-toggle--open .header__burger-line:nth-child(2) {
  opacity: 0;
  transform: translateX(-8px);
}

.header__mobile-toggle--open .header__burger-line:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* ── Mobile Menu ───────────────────────────── */
.header__mobile-menu {
  display: none;
  flex-direction: column;
  background: rgba(10, 10, 15, 0.98);
  padding: 20px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  gap: 4px;
}

.header__mobile-menu--open {
  display: flex;
}

.header__mobile-link {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  transition: color 0.2s;
}

.header__mobile-link:hover {
  color: #ffffff;
}

.header__mobile-actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

/* ── Responsive ────────────────────────────── */
@media (max-width: 768px) {
  .header__links,
  .header__actions {
    display: none;
  }

  .header__mobile-toggle {
    display: flex;
  }
}
</style>
