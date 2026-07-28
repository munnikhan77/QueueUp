<template>
  <footer class="footer">
    <div class="footer__inner container">
      <!-- Top Row -->
      <div class="footer__top">
        <!-- Brand -->
        <div class="footer__brand">
          <div class="footer__logo">
            <div class="footer__logo-icon">
              <svg width="26" height="26" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 5L3 15L7 25" stroke="url(#f1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 5L10 15L14 25" stroke="url(#f2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M21 5L17 15L21 25" stroke="url(#f3)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                <defs>
                  <linearGradient id="f1" x1="3" y1="5" x2="7" y2="25" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#7C3AED"/>
                    <stop offset="100%" stop-color="#6366F1"/>
                  </linearGradient>
                  <linearGradient id="f2" x1="10" y1="5" x2="14" y2="25" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#6366F1"/>
                    <stop offset="100%" stop-color="#06B6D4"/>
                  </linearGradient>
                  <linearGradient id="f3" x1="17" y1="5" x2="21" y2="25" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#06B6D4"/>
                    <stop offset="100%" stop-color="#10B981"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span class="footer__logo-text">QueueUp</span>
          </div>
          <p class="footer__tagline">
            Find your squad. Queue up.<br />Play better — every game.
          </p>
          <div class="footer__socials">
            <a href="#" class="footer__social-link" aria-label="Discord">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
            </a>
            <a href="#" class="footer__social-link" aria-label="Twitter / X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" class="footer__social-link" aria-label="Reddit">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>
            </a>
          </div>
        </div>

        <!-- Links -->
        <div class="footer__links-grid">
          <div v-for="col in footerColumns" :key="col.heading" class="footer__col">
            <h4 class="footer__col-heading">{{ col.heading }}</h4>
            <ul class="footer__col-list">
              <li v-for="item in col.links" :key="item.label">
                <a :href="item.href" class="footer__col-link">{{ item.label }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div class="footer__bottom">
        <p class="footer__copyright">© 2025 QueueUp. All rights reserved.</p>
        <div class="footer__legal">
          <a href="#" class="footer__legal-link">Privacy Policy</a>
          <a href="#" class="footer__legal-link">Terms of Service</a>
          <a href="#" class="footer__legal-link">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerColumns = [
  {
    heading: 'Platform',
    links: [
      { label: 'Find Teammates', href: '#' },
      { label: 'Browse Players', href: '#' },
      { label: 'Custom Matches', href: '#' },
      { label: 'Leaderboard', href: '#' },
    ],
  },
  {
    heading: 'Games',
    links: [
      { label: 'Valorant', href: '#' },
      { label: 'PUBG', href: '#' },
      { label: 'League of Legends', href: '#' },
      { label: 'Call of Duty', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
]
</script>

<style scoped>
.footer {
  background: #0d0d14;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding: 64px 0 0;
}

.footer__inner {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

/* ── Top ───────────────────────────────────── */
.footer__top {
  display: flex;
  gap: 64px;
}

/* ── Brand ─────────────────────────────────── */
.footer__brand {
  flex-shrink: 0;
  max-width: 260px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.footer__logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer__logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer__logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.3px;
}

.footer__tagline {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.7;
}

.footer__socials {
  display: flex;
  gap: 12px;
}

.footer__social-link {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.2s ease;
  text-decoration: none;
}

.footer__social-link:hover {
  background: rgba(124, 58, 237, 0.2);
  border-color: rgba(124, 58, 237, 0.4);
  color: #ffffff;
}

/* ── Links Grid ────────────────────────────── */
.footer__links-grid {
  display: flex;
  gap: 48px;
  flex: 1;
  justify-content: flex-end;
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.footer__col-heading {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

.footer__col-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  list-style: none;
}

.footer__col-link {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__col-link:hover {
  color: rgba(255, 255, 255, 0.85);
}

/* ── Bottom ────────────────────────────────── */
.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.footer__copyright {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
}

.footer__legal {
  display: flex;
  gap: 20px;
}

.footer__legal-link {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__legal-link:hover {
  color: rgba(255, 255, 255, 0.7);
}

/* ── Responsive ────────────────────────────── */
@media (max-width: 900px) {
  .footer__top {
    flex-direction: column;
    gap: 40px;
  }

  .footer__brand {
    max-width: 100%;
  }

  .footer__links-grid {
    justify-content: flex-start;
    flex-wrap: wrap;
    gap: 32px;
  }
}

@media (max-width: 600px) {
  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
