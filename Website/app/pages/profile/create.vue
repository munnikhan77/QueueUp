<template>
  <div class="profile-page">
    <!-- Header -->
    <header class="profile-page__header">
      <div class="profile-page__header-container">
        <NuxtLink to="/dashboard" class="profile-page__back-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Dashboard
        </NuxtLink>

        <div class="profile-page__header-title">
          <span class="profile-page__badge">{{ profileStore.isExistingProfile ? 'EDIT PROFILE' : 'IDENTITY CREATOR' }}</span>
          <h1>{{ profileStore.isExistingProfile ? 'Edit Gaming Profile' : 'Create Gaming Profile' }}</h1>
        </div>

        <div class="profile-page__header-actions">
          <button class="btn btn-ghost" @click="profileStore.resetToDefault">
            Reset Defaults
          </button>
          <button class="btn btn-primary" @click="handleSaveProfile">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="17 21 17 13 7 13 7 21"></polyline>
              <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
            Save Profile
          </button>
        </div>
      </div>
    </header>

    <!-- Success Toast Notification -->
    <Transition name="toast">
      <div v-if="profileStore.saveSuccessMessage" class="profile-page__toast">
        <div class="profile-page__toast-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <div>
          <div class="profile-page__toast-title">Profile Saved!</div>
          <div class="profile-page__toast-sub">{{ profileStore.saveSuccessMessage }}</div>
        </div>
      </div>
    </Transition>

    <!-- Main Content Area -->
    <main class="profile-page__main container">
      <div class="profile-page__grid">

        <!-- Form Column -->
        <div class="profile-page__form-col">
          <!-- Navigation Steps / Tabs indicator -->
          <div class="profile-page__form-section">
            <h2 class="profile-page__section-heading">
              <span class="profile-page__step-num">1</span>
              Basic Identity & Bio
            </h2>
            
            <div class="profile-page__field-group">
              <div class="profile-page__field">
                <label class="profile-page__label">GamerTag / Handle <span class="req">*</span></label>
                <input
                  type="text"
                  class="profile-page__input"
                  v-model="profileStore.profile.gamerTag"
                  placeholder="e.g. StormRider#7741"
                />
                <span class="profile-page__hint">Your primary identity visible to teammates in lobby</span>
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">Player Title / Tagline</label>
                <input
                  type="text"
                  class="profile-page__input"
                  v-model="profileStore.profile.title"
                  placeholder="e.g. Competitive Controller Main & Shotcaller"
                />
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">Lobby Status</label>
                <select class="profile-page__select" v-model="profileStore.profile.status">
                  <option value="Looking for Squad">Looking for Squad (Active LF5)</option>
                  <option value="Online">Online & Ready</option>
                  <option value="In Game">Currently In Game</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">Player Bio</label>
                <textarea
                  class="profile-page__textarea"
                  v-model="profileStore.profile.bio"
                  rows="3"
                  placeholder="Tell potential teammates about your playstyle, map preferences, and goals..."
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Section 2: Gaming Identity -->
          <div class="profile-page__form-section">
            <h2 class="profile-page__section-heading">
              <span class="profile-page__step-num">2</span>
              Game & Rank Setup
            </h2>

            <div class="profile-page__field-group">
              <div class="profile-page__grid-2">
                <div class="profile-page__field">
                  <label class="profile-page__label">Primary Game</label>
                  <select
                    class="profile-page__select"
                    v-model="profileStore.profile.primaryGame"
                    @change="handleGameChange"
                  >
                    <option v-for="game in GAME_OPTIONS" :key="game" :value="game">
                      {{ game }}
                    </option>
                  </select>
                </div>

                <div class="profile-page__field">
                  <label class="profile-page__label">Secondary Game</label>
                  <select class="profile-page__select" v-model="profileStore.profile.secondaryGame">
                    <option value="">None</option>
                    <option v-for="game in GAME_OPTIONS" :key="game" :value="game">
                      {{ game }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="profile-page__grid-2">
                <div class="profile-page__field">
                  <label class="profile-page__label">Region / Server</label>
                  <select class="profile-page__select" v-model="profileStore.profile.region">
                    <option v-for="reg in REGION_OPTIONS" :key="reg" :value="reg">
                      {{ reg }}
                    </option>
                  </select>
                </div>

                <div class="profile-page__field">
                  <label class="profile-page__label">Rank Tier</label>
                  <select
                    class="profile-page__select"
                    v-model="profileStore.profile.rank"
                    @change="handleRankChange"
                  >
                    <option v-for="r in availableRanks" :key="r.rank" :value="r.rank">
                      {{ r.rank }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="profile-page__grid-2">
                <div class="profile-page__field">
                  <label class="profile-page__label">Primary Role</label>
                  <select class="profile-page__select" v-model="profileStore.profile.primaryRole">
                    <option v-for="role in ROLE_OPTIONS" :key="role" :value="role">
                      {{ role }}
                    </option>
                  </select>
                </div>

                <div class="profile-page__field">
                  <label class="profile-page__label">Secondary Role</label>
                  <select class="profile-page__select" v-model="profileStore.profile.secondaryRole">
                    <option value="">None</option>
                    <option v-for="role in ROLE_OPTIONS" :key="role" :value="role">
                      {{ role }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <!-- Section 3: Playstyle & Comms -->
          <div class="profile-page__form-section">
            <h2 class="profile-page__section-heading">
              <span class="profile-page__step-num">3</span>
              Playstyle & Comms Preferences
            </h2>

            <div class="profile-page__field-group">
              <div class="profile-page__toggle-field">
                <div>
                  <div class="profile-page__toggle-title">Microphone Required</div>
                  <div class="profile-page__toggle-sub">Show teammates you communicate via voice in match</div>
                </div>
                <label class="profile-page__switch">
                  <input type="checkbox" v-model="profileStore.profile.micRequired">
                  <span class="profile-page__slider"></span>
                </label>
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">Gaming Schedule / Active Hours</label>
                <input
                  type="text"
                  class="profile-page__input"
                  v-model="profileStore.profile.availableHours"
                  placeholder="e.g. Mon-Fri 6 PM - 11 PM EST, All day Weekends"
                />
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">
                  Playstyle Badges <span class="profile-page__sub-label">(Select up to 6)</span>
                </label>
                <div class="profile-page__chips">
                  <button
                    v-for="tag in PLAYSTYLE_TAGS"
                    :key="tag"
                    type="button"
                    class="profile-page__chip"
                    :class="{ 'profile-page__chip--active': profileStore.profile.playstyleTags.includes(tag) }"
                    @click="profileStore.togglePlaystyleTag(tag)"
                  >
                    {{ profileStore.profile.playstyleTags.includes(tag) ? '✓ ' : '+ ' }}{{ tag }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Section 4: Social & Gamer IDs -->
          <div class="profile-page__form-section">
            <h2 class="profile-page__section-heading">
              <span class="profile-page__step-num">4</span>
              Connected Handles & Socials
            </h2>

            <div class="profile-page__field-group">
              <div class="profile-page__grid-2">
                <div class="profile-page__field">
                  <label class="profile-page__label">Discord Username</label>
                  <input
                    type="text"
                    class="profile-page__input"
                    v-model="profileStore.profile.discordTag"
                    placeholder="e.g. GamerName#0001"
                  />
                </div>

                <div class="profile-page__field">
                  <label class="profile-page__label">Riot ID / In-Game ID</label>
                  <input
                    type="text"
                    class="profile-page__input"
                    v-model="profileStore.profile.riotId"
                    placeholder="e.g. Player#NA1"
                  />
                </div>
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">Steam Community Profile URL</label>
                <input
                  type="text"
                  class="profile-page__input"
                  v-model="profileStore.profile.steamId"
                  placeholder="e.g. steamcommunity.com/id/gamername"
                />
              </div>
            </div>
          </div>

          <!-- Section 5: Card Personalization -->
          <div class="profile-page__form-section">
            <h2 class="profile-page__section-heading">
              <span class="profile-page__step-num">5</span>
              Card Aesthetic Customization
            </h2>

            <div class="profile-page__field-group">
              <div class="profile-page__field">
                <label class="profile-page__label">Banner Theme Gradient</label>
                <div class="profile-page__presets-grid">
                  <button
                    v-for="preset in BANNER_PRESETS"
                    :key="preset.name"
                    type="button"
                    class="profile-page__preset-btn"
                    :class="{ 'profile-page__preset-btn--active': profileStore.profile.bannerGradient === preset.gradient }"
                    @click="profileStore.profile.bannerGradient = preset.gradient"
                  >
                    <div class="profile-page__preset-swatch" :style="{ background: preset.gradient }"></div>
                    <span class="profile-page__preset-name">{{ preset.name }}</span>
                  </button>
                </div>
              </div>

              <div class="profile-page__field">
                <label class="profile-page__label">Avatar Background Color</label>
                <div class="profile-page__colors-row">
                  <button
                    v-for="c in avatarColors"
                    :key="c"
                    type="button"
                    class="profile-page__color-circle"
                    :class="{ 'profile-page__color-circle--active': profileStore.profile.avatarColor === c }"
                    :style="{ background: c }"
                    @click="profileStore.profile.avatarColor = c"
                  ></button>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Action Buttons -->
          <div class="profile-page__bottom-actions">
            <button class="btn btn-primary btn-large" @click="handleSaveProfile">
              {{ profileStore.isExistingProfile ? 'Update Profile' : 'Save & Activate Profile' }}
            </button>
            <NuxtLink to="/dashboard" class="btn btn-ghost">
              Cancel
            </NuxtLink>
          </div>

        </div>

        <!-- Sticky Preview Column -->
        <div class="profile-page__preview-col">
          <div class="profile-page__preview-sticky">
            <div class="profile-page__preview-header">
              <div class="profile-page__preview-live-tag">
                <span class="profile-page__live-pulse"></span>
                LIVE PREVIEW
              </div>
              <p class="profile-page__preview-sub">How your card looks to other squad leaders</p>
            </div>

            <!-- Player Id Card Component -->
            <PlayerIdCard
              :gamer-tag="profileStore.profile.gamerTag"
              :title="profileStore.profile.title"
              :bio="profileStore.profile.bio"
              :primary-game="profileStore.profile.primaryGame"
              :secondary-game="profileStore.profile.secondaryGame"
              :region="profileStore.profile.region"
              :rank="profileStore.profile.rank"
              :rank-color="profileStore.profile.rankColor"
              :primary-role="profileStore.profile.primaryRole"
              :secondary-role="profileStore.profile.secondaryRole"
              :playstyle-tags="profileStore.profile.playstyleTags"
              :mic-required="profileStore.profile.micRequired"
              :discord-tag="profileStore.profile.discordTag"
              :riot-id="profileStore.profile.riotId"
              :steam-id="profileStore.profile.steamId"
              :avatar-color="profileStore.profile.avatarColor"
              :banner-gradient="profileStore.profile.bannerGradient"
              :reputation-score="profileStore.profile.reputationScore"
              :win-rate="profileStore.profile.winRate"
              :status="profileStore.profile.status"
            />

            <!-- Preview Hints -->
            <div class="profile-page__card-tips">
              <div class="profile-page__tip">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <span>Players with <strong>Mic Required</strong> & active rank get 3x more lobby invitations.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import { computed, onMounted } from 'vue'
import {
  useProfileStore,
  GAME_OPTIONS,
  REGION_OPTIONS,
  RANK_OPTIONS,
  ROLE_OPTIONS,
  PLAYSTYLE_TAGS,
  BANNER_PRESETS,
} from '~/stores/profile'

import PlayerIdCard from '~/components/profile/PlayerIdCard.vue'

const profileStore = useProfileStore()

const avatarColors = [
  '#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444', '#ec4899', '#8b5cf6', '#d97706'
]

onMounted(() => {
  profileStore.init()
})

const availableRanks = computed(() => {
  const game = profileStore.profile.primaryGame
  return RANK_OPTIONS[game] || RANK_OPTIONS.Default
})

function handleGameChange() {
  const ranks = availableRanks.value
  if (ranks && ranks.length > 0) {
    profileStore.profile.rank = ranks[Math.floor(ranks.length / 2)].rank
    profileStore.profile.rankColor = ranks[Math.floor(ranks.length / 2)].color
  }
}

function handleRankChange() {
  const selected = availableRanks.value.find((r) => r.rank === profileStore.profile.rank)
  if (selected) {
    profileStore.profile.rankColor = selected.color
  }
}

function handleSaveProfile() {
  profileStore.saveProfile()
}

useHead(computed(() => ({
  title: profileStore.isExistingProfile
    ? 'Edit Player Profile — QueueUp'
    : 'Create Player Profile — QueueUp',
})))
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: var(--color-bg);
  color: #ffffff;
  padding-bottom: 60px;
}

/* ── Header ──────────────────────────────── */
.profile-page__header {
  background: rgba(17, 17, 24, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  position: sticky;
  top: 0;
  z-index: 90;
  padding: 16px 0;
}

.profile-page__header-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.profile-page__back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  font-weight: 500;
  transition: color 0.2s;
}

.profile-page__back-btn:hover {
  color: #ffffff;
}

.profile-page__header-title {
  text-align: center;
}

.profile-page__badge {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--color-indigo);
  display: block;
}

.profile-page__header-title h1 {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.profile-page__header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* ── Toast Notification ──────────────────── */
.profile-page__toast {
  position: fixed;
  top: 84px;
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

.profile-page__toast-title {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

.profile-page__toast-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

/* Toast transition */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

/* ── Main Layout ─────────────────────────── */
.profile-page__main {
  max-width: 1300px;
  margin-top: 32px;
}

.profile-page__grid {
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 36px;
  align-items: start;
}

/* ── Form Section Card ───────────────────── */
.profile-page__form-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.profile-page__form-section {
  background: rgba(17, 17, 24, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  padding: 24px;
  transition: border-color 0.2s;
}

.profile-page__form-section:hover {
  border-color: rgba(124, 58, 237, 0.3);
}

.profile-page__section-heading {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #ffffff;
}

.profile-page__step-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-indigo));
  font-size: 12px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.profile-page__field-group {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.profile-page__grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.profile-page__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.profile-page__label {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
}

.profile-page__sub-label {
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.45);
}

.profile-page__label .req {
  color: var(--color-red);
}

.profile-page__input,
.profile-page__select,
.profile-page__textarea {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 11px 14px;
  font-family: var(--font-family);
  font-size: 14px;
  color: #ffffff;
  outline: none;
  transition: all 0.2s ease;
}

.profile-page__input:focus,
.profile-page__select:focus,
.profile-page__textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 12px rgba(124, 58, 237, 0.3);
  background: rgba(0, 0, 0, 0.6);
}

.profile-page__select option {
  background: #111118;
  color: #ffffff;
}

.profile-page__hint {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
}

/* Toggle field */
.profile-page__toggle-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.25);
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.profile-page__toggle-title {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.profile-page__toggle-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
}

/* Switch styling */
.profile-page__switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
}

.profile-page__switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.profile-page__slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.15);
  transition: .3s;
  border-radius: 24px;
}

.profile-page__slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .3s;
  border-radius: 50%;
}

input:checked + .profile-page__slider {
  background: linear-gradient(135deg, var(--color-primary), var(--color-indigo));
}

input:checked + .profile-page__slider:before {
  transform: translateX(20px);
}

/* Chips / Tags */
.profile-page__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.profile-page__chip {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.profile-page__chip:hover {
  background: rgba(124, 58, 237, 0.15);
  border-color: rgba(124, 58, 237, 0.4);
  color: #ffffff;
}

.profile-page__chip--active {
  background: rgba(124, 58, 237, 0.25);
  border-color: var(--color-primary);
  color: #ffffff;
  box-shadow: 0 0 10px rgba(124, 58, 237, 0.2);
}

/* Preset Gradients Grid */
.profile-page__presets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
}

.profile-page__preset-btn {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.profile-page__preset-btn:hover {
  border-color: var(--color-primary);
}

.profile-page__preset-btn--active {
  border-color: var(--color-primary);
  background: rgba(124, 58, 237, 0.15);
  box-shadow: 0 0 12px rgba(124, 58, 237, 0.25);
}

.profile-page__preset-swatch {
  width: 100%;
  height: 32px;
  border-radius: 6px;
}

.profile-page__preset-name {
  font-size: 11px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
}

/* Colors row */
.profile-page__colors-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.profile-page__color-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}

.profile-page__color-circle:hover {
  transform: scale(1.15);
}

.profile-page__color-circle--active {
  border-color: #ffffff;
  transform: scale(1.15);
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.5);
}

/* Bottom actions */
.profile-page__bottom-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}

.btn-large {
  padding: 14px 36px;
  font-size: 16px;
  font-weight: 700;
}

/* ── Preview Column ──────────────────────── */
.profile-page__preview-col {
  position: relative;
}

.profile-page__preview-sticky {
  position: sticky;
  top: 96px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.profile-page__preview-header {
  background: rgba(17, 17, 24, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 12px 16px;
  border-radius: 14px;
}

.profile-page__preview-live-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #10b981;
  margin-bottom: 2px;
}

.profile-page__live-pulse {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
  animation: pulse-dot 1.5s infinite;
}

.profile-page__preview-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
}

.profile-page__card-tips {
  background: rgba(6, 182, 212, 0.08);
  border: 1px solid rgba(6, 182, 212, 0.2);
  border-radius: 12px;
  padding: 12px 14px;
}

.profile-page__tip {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.4;
}

/* Responsive */
@media (max-width: 992px) {
  .profile-page__grid {
    grid-template-columns: 1fr;
  }

  .profile-page__preview-sticky {
    position: static;
  }

  .profile-page__grid-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .profile-page__header-container {
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    padding: 0 16px;
  }

  .profile-page__header-title {
    order: -1;
    width: 100%;
  }

  .profile-page__toast {
    top: 76px;
    right: 12px;
    left: 12px;
  }

  .profile-page__main {
    margin-top: 20px;
    padding: 0 16px;
  }

  .profile-page__form-section {
    padding: 16px;
  }

  .profile-page__input,
  .profile-page__select,
  .profile-page__textarea {
    font-size: 16px;
  }

  .profile-page__bottom-actions {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .profile-page__bottom-actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
