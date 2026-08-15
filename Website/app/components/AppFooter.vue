<template>
  <footer class="footer">
    <div class="footer__inner">
      <!-- Main Grid Columns -->
      <div class="footer__grid">
        <!-- Brand & Tagline -->
        <div class="footer__brand-col">
          <h3 class="footer__brand-title">QueueUp</h3>
          <p class="footer__brand-text">
            The LFG platform that connects gamers for the ultimate team experience.
          </p>

          <!-- Social Icons (White Circles) -->
          <div class="footer__socials">
            <a href="#" class="footer__social-circle" aria-label="Discord">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#0d0e15">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
              </svg>
            </a>
            <a href="#" class="footer__social-circle" aria-label="X / Twitter">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#0d0e15">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" class="footer__social-circle" aria-label="Reddit">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#0d0e15">
                <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
              </svg>
            </a>
            <a href="#" class="footer__social-circle" aria-label="YouTube">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#0d0e15">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Product Column -->
        <div class="footer__nav-col">
          <h4 class="footer__nav-title">Product</h4>
          <ul class="footer__nav-list">
            <li><NuxtLink to="/blog" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/></svg> Blog</NuxtLink></li>
            <li><NuxtLink to="/faq" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> FAQ</NuxtLink></li>
            <li><a href="#" class="footer__nav-link"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z"/></svg> Discord App</a></li>
            <li><a href="#" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" stroke-width="2"/><line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Google Play</a></li>
          </ul>
        </div>

        <!-- Company Column -->
        <div class="footer__nav-col">
          <h4 class="footer__nav-title">Company</h4>
          <ul class="footer__nav-list">
            <li><a href="#" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M23 21v-2a4 4 0 0 0-3-3.87"/><path stroke="currentColor" stroke-width="2" d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Join the Team</a></li>
            <li><a href="#" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg> Partner with Us</a></li>
            <li><NuxtLink to="/contact" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/></svg> Contact us</NuxtLink></li>
          </ul>
        </div>

        <!-- Legal Column -->
        <div class="footer__nav-col">
          <h4 class="footer__nav-title">Legal</h4>
          <ul class="footer__nav-list">
            <li><NuxtLink to="/terms" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8" stroke="currentColor" stroke-width="2"/></svg> Terms of use</NuxtLink></li>
            <li><NuxtLink to="/privacy" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Privacy Policy</NuxtLink></li>
            <li><NuxtLink to="/cookies" class="footer__nav-link"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><circle cx="15" cy="9" r="1.5" fill="currentColor"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/></svg> Cookie Settings</NuxtLink></li>
          </ul>

          <!-- Language Selector -->
          <div class="footer__lang">
            <button class="footer__lang-btn footer__lang-btn--active">EN</button>
            <button class="footer__lang-btn">RU</button>
          </div>
        </div>

      </div>

      <!-- Legal Disclaimers -->
      <div class="footer__disclaimers">
        <p>
          QueueUp is not affiliated with, endorsed, sponsored, or approved by any game publisher. All game titles, artwork, and associated imagery are trademarks and/or copyright material of their respective owners.
        </p>
        <p>
          QueueUp isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
        </p>
        <p>
          Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. This material is not official and is not endorsed by Epic.
        </p>
        <p>
          Tom Clancy's, The Division logo, Rainbow Six, the Soldier icon, Ubisoft, and the Ubisoft logo are registered or unregistered trademarks of Ubisoft Entertainment in the US and/or other countries. This material is not official and is not endorsed by Ubisoft.
        </p>
      </div>

      <!-- Bottom Bar -->
      <div class="footer__bottom">
        <span class="footer__copyright">© 2026 QueueUp</span>
        <span class="footer__tagline-bottom">Made for gamers, by gamers</span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Footer component matching the design screenshot
</script>

<style scoped>
.footer {
  background: #090a0f;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding: 48px 0 24px;
  width: 100%;
  color: rgba(255, 255, 255, 0.6);
  font-family: inherit;
}

.footer__inner {
  max-width: 1450px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

/* ── Grid ────────────────────────────────────────────── */
.footer__grid {
  display: grid;
  grid-template-columns: 2.2fr 1fr 1fr 1fr;
  gap: 40px;
}

/* ── Brand Column ────────────────────────────────────── */
.footer__brand-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 320px;
}

.footer__brand-title {
  font-size: 19px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.3px;
}

.footer__brand-text {
  font-size: 13.5px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.45);
}

/* Social Circles */
.footer__socials {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
}

.footer__social-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, opacity 0.2s ease;
  text-decoration: none;
}

.footer__social-circle:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

/* ── Nav Columns ─────────────────────────────────────── */
.footer__nav-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.footer__nav-title {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.footer__nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer__nav-link {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  transition: color 0.18s ease;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.footer__nav-link:hover {
  color: rgba(255, 255, 255, 0.85);
}

/* Language selector */
.footer__lang {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.footer__lang-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 4px;
  transition: color 0.18s ease;
}

.footer__lang-btn--active {
  color: #ffffff;
}

.footer__lang-btn:hover {
  color: #ffffff;
}

/* ── Disclaimers ─────────────────────────────────────── */
.footer__disclaimers {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 12px;
}

.footer__disclaimers p {
  font-size: 11px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.32);
}

/* ── Bottom Bar ──────────────────────────────────────── */
.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.35);
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }
}

@media (max-width: 600px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
  .footer__inner {
    padding: 0 20px;
  }
  .footer__bottom {
    flex-wrap: wrap;
    gap: 8px;
  }
}
</style>