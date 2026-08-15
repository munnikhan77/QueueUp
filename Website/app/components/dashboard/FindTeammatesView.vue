<template>
  <div>
    <!-- Wizard View (Before Submit) -->
    <div v-if="!isSubmitted" class="ft-wizard">
      <!-- Title -->
      <h1 class="ft-wizard__title">Find Teammates</h1>

      <!-- Stepper Header -->
      <div class="ft-wizard__stepper">
        <div class="ft-wizard__step" :class="{ 'ft-wizard__step--active': currentStep === 1, 'ft-wizard__step--completed': currentStep > 1 }">
          <div class="ft-wizard__step-num">
            <svg v-if="currentStep > 1" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span v-else>1</span>
          </div>
          <span class="ft-wizard__step-label">Game</span>
        </div>
        <div class="ft-wizard__step-line" :class="{ 'ft-wizard__step-line--active': currentStep > 1 }"></div>
        <div class="ft-wizard__step" :class="{ 'ft-wizard__step--active': currentStep === 2 }">
          <div class="ft-wizard__step-num">2</div>
          <span class="ft-wizard__step-label">Details</span>
        </div>
      </div>

    <!-- Step 1: Game & Platform Selection -->
    <div v-if="currentStep === 1" class="ft-wizard__content">
      <!-- Custom Game Dropdown with Icons -->
      <div class="ft-wizard__group">
        <label class="ft-wizard__label">Game <span class="ft-wizard__req">*</span></label>
        
        <div class="ft-dropdown" ref="gameDropdownRef">
          <button
            type="button"
            class="ft-dropdown__trigger"
            :class="{ 'ft-dropdown__trigger--active': gameDropdownOpen }"
            @click="gameDropdownOpen = !gameDropdownOpen"
          >
            <div class="ft-dropdown__selected">
              <span v-if="selectedGameObj" class="ft-dropdown__icon" v-html="selectedGameObj.icon"></span>
              <span class="ft-dropdown__text" :class="{ 'ft-dropdown__placeholder': !selectedGameObj }">
                {{ selectedGameObj ? selectedGameObj.name : 'Select game' }}
              </span>
            </div>
            <svg class="ft-dropdown__arrow" :class="{ 'ft-dropdown__arrow--open': gameDropdownOpen }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>

          <Transition name="dropdown-slide">
            <div v-if="gameDropdownOpen" class="ft-dropdown__menu">
              <button
                v-for="game in games"
                :key="game.name"
                type="button"
                class="ft-dropdown__item"
                :class="{ 'ft-dropdown__item--selected': form.game === game.name }"
                @click="selectGame(game.name)"
              >
                <span class="ft-dropdown__icon" v-html="game.icon"></span>
                <span class="ft-dropdown__name">{{ game.name }}</span>
              </button>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Platform Selection -->
      <div class="ft-wizard__group">
        <label class="ft-wizard__label">Platform <span class="ft-wizard__req">*</span></label>
        <div class="ft-wizard__platform-row">
          <button
            v-for="p in platforms"
            :key="p.id"
            type="button"
            class="ft-wizard__platform-btn"
            :class="{ 'ft-wizard__platform-btn--active': form.platform === p.id }"
            @click="form.platform = p.id"
            :title="p.name"
          >
            <span v-html="p.icon"></span>
          </button>
        </div>
      </div>

      <!-- Mic Selection -->
      <div class="ft-wizard__group">
        <label class="ft-wizard__label">Mic</label>
        <div class="ft-wizard__mic-row">
          <button
            type="button"
            class="ft-wizard__mic-btn"
            :class="{ 'ft-wizard__mic-btn--active': !form.hasMic }"
            @click="form.hasMic = false"
            title="Mic Off / No Mic"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="1" y1="1" x2="23" y2="23"/>
              <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
              <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
          </button>
          <button
            type="button"
            class="ft-wizard__mic-btn"
            :class="{ 'ft-wizard__mic-btn--active': form.hasMic }"
            @click="form.hasMic = true"
            title="Mic Required / Preferred"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Languages Selection -->
      <div class="ft-wizard__group">
        <label class="ft-wizard__label">Languages</label>
        <div class="ft-wizard__select-wrap">
          <select v-model="selectedLanguageInput" class="ft-wizard__select" @change="addLanguage(selectedLanguageInput)">
            <option value="" disabled selected>Select language</option>
            <option v-for="lang in availableLanguages" :key="lang.code" :value="lang.name">
              {{ lang.name }} ({{ lang.native }})
            </option>
          </select>
          <svg class="ft-wizard__select-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>

        <div class="ft-wizard__lang-tags">
          <span class="ft-wizard__lang-popular-label">Popular</span>
          <button
            v-for="lang in popularLanguages"
            :key="lang.name"
            type="button"
            class="ft-wizard__lang-tag"
            :class="{ 'ft-wizard__lang-tag--selected': form.languages.includes(lang.name) }"
            @click="toggleLanguage(lang.name)"
          >
            + {{ lang.name }} ({{ lang.native }})
          </button>
        </div>
      </div>

      <div class="ft-wizard__actions">
        <button class="ft-wizard__btn-next" :disabled="!form.game" @click="currentStep = 2">
          Next
        </button>
      </div>
    </div>

    <!-- Step 2: Details & Social Banner Layout -->
    <div v-else-if="currentStep === 2 && !isSubmitted" class="ft-step2-layout">
      <!-- Left Column: Form Fields -->
      <div class="ft-step2-form">
        <!-- Description -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Description <span class="ft-wizard__req">*</span></label>
          <textarea
            v-model="form.description"
            class="ft-wizard__textarea"
            rows="4"
            placeholder="Say who you're looking for and how you play - it'll help others team up with you."
          ></textarea>
        </div>

        <!-- Skill Dropdown with Icons -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Skill <span class="ft-tooltip-icon" title="Skill level">?</span></label>
          <div class="ft-dropdown" ref="skillDropdownRef">
            <button
              type="button"
              class="ft-dropdown__trigger"
              :class="{ 'ft-dropdown__trigger--active': skillDropdownOpen }"
              @click="skillDropdownOpen = !skillDropdownOpen"
            >
              <div class="ft-dropdown__selected">
                <span v-if="selectedSkillObj" class="ft-dropdown__icon" v-html="selectedSkillObj.icon"></span>
                <span class="ft-dropdown__text" :class="{ 'ft-dropdown__placeholder': !selectedSkillObj }">
                  {{ selectedSkillObj ? selectedSkillObj.name : 'Select' }}
                </span>
              </div>
              <svg class="ft-dropdown__arrow" :class="{ 'ft-dropdown__arrow--open': skillDropdownOpen }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <Transition name="dropdown-slide">
              <div v-if="skillDropdownOpen" class="ft-dropdown__menu">
                <button
                  v-for="s in skills"
                  :key="s.name"
                  type="button"
                  class="ft-dropdown__item"
                  :class="{ 'ft-dropdown__item--selected': form.skill === s.name }"
                  @click="form.skill = s.name; skillDropdownOpen = false"
                >
                  <span class="ft-dropdown__icon" v-html="s.icon"></span>
                  <span class="ft-dropdown__name">{{ s.name }}</span>
                </button>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Goals Chips -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Goals <span class="ft-tooltip-icon" title="Your gaming objective">?</span></label>
          <div class="ft-wizard__chip-row">
            <button
              v-for="g in goals"
              :key="g.name"
              type="button"
              class="ft-wizard__chip"
              :class="{ 'ft-wizard__chip--active': form.goals.includes(g.name) }"
              @click="toggleGoal(g.name)"
            >
              <span>{{ g.icon }}</span> {{ g.name }}
            </button>
          </div>
        </div>

        <!-- Playstyle Chips -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Playstyle <span class="ft-tooltip-icon" title="Your playstyle in-game">?</span></label>
          <div class="ft-wizard__chip-row">
            <button
              v-for="ps in playstyles"
              :key="ps.name"
              type="button"
              class="ft-wizard__chip"
              :class="{ 'ft-wizard__chip--active': form.playstyle.includes(ps.name) }"
              @click="togglePlaystyle(ps.name)"
            >
              <span>{{ ps.icon }}</span> {{ ps.name }}
            </button>
          </div>
        </div>

        <!-- Game Mode Dropdown with Icons -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Game mode</label>
          <div class="ft-dropdown" ref="gameModeDropdownRef">
            <button
              type="button"
              class="ft-dropdown__trigger"
              :class="{ 'ft-dropdown__trigger--active': gameModeDropdownOpen }"
              @click="gameModeDropdownOpen = !gameModeDropdownOpen"
            >
              <div class="ft-dropdown__selected">
                <span v-if="selectedGameModeObj" class="ft-dropdown__icon" v-html="selectedGameModeObj.icon"></span>
                <span class="ft-dropdown__text" :class="{ 'ft-dropdown__placeholder': !selectedGameModeObj }">
                  {{ selectedGameModeObj ? selectedGameModeObj.name : 'Select' }}
                </span>
              </div>
              <svg class="ft-dropdown__arrow" :class="{ 'ft-dropdown__arrow--open': gameModeDropdownOpen }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <Transition name="dropdown-slide">
              <div v-if="gameModeDropdownOpen" class="ft-dropdown__menu">
                <button
                  v-for="gm in gameModes"
                  :key="gm.name"
                  type="button"
                  class="ft-dropdown__item"
                  :class="{ 'ft-dropdown__item--selected': form.gameMode === gm.name }"
                  @click="form.gameMode = gm.name; gameModeDropdownOpen = false"
                >
                  <span class="ft-dropdown__icon" v-html="gm.icon"></span>
                  <span class="ft-dropdown__name">{{ gm.name }}</span>
                </button>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Current Rank Dropdown with Icons -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Current rank</label>
          <div class="ft-dropdown" ref="rankDropdownRef">
            <button
              type="button"
              class="ft-dropdown__trigger"
              :class="{ 'ft-dropdown__trigger--active': rankDropdownOpen }"
              @click="rankDropdownOpen = !rankDropdownOpen"
            >
              <div class="ft-dropdown__selected">
                <span v-if="selectedRankObj" class="ft-dropdown__icon" v-html="selectedRankObj.icon"></span>
                <span class="ft-dropdown__text" :class="{ 'ft-dropdown__placeholder': !selectedRankObj }">
                  {{ selectedRankObj ? selectedRankObj.name : 'Select' }}
                </span>
              </div>
              <svg class="ft-dropdown__arrow" :class="{ 'ft-dropdown__arrow--open': rankDropdownOpen }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <Transition name="dropdown-slide">
              <div v-if="rankDropdownOpen" class="ft-dropdown__menu">
                <button
                  v-for="r in rankOptions"
                  :key="r.name"
                  type="button"
                  class="ft-dropdown__item"
                  :class="{ 'ft-dropdown__item--selected': form.rank === r.name }"
                  @click="form.rank = r.name; rankDropdownOpen = false"
                >
                  <span class="ft-dropdown__icon" v-html="r.icon"></span>
                  <span class="ft-dropdown__name">{{ r.name }}</span>
                </button>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Favorite Legend (max 2) -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Favorite legend (max 2)</label>
          <div class="ft-wizard__select-wrap">
            <select v-model="form.favoriteLegend" class="ft-wizard__select">
              <option value="" disabled selected>Select</option>
              <option v-for="leg in legends" :key="leg" :value="leg">{{ leg }}</option>
            </select>
            <svg class="ft-wizard__select-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>

        <!-- Region -->
        <div class="ft-wizard__group">
          <label class="ft-wizard__label">Region</label>
          <div class="ft-wizard__select-wrap">
            <select v-model="form.region" class="ft-wizard__select">
              <option value="" disabled selected>Select</option>
              <option v-for="reg in regions" :key="reg" :value="reg">{{ reg }}</option>
            </select>
            <svg class="ft-wizard__select-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Right Column: Social Banner Preview Card -->
      <div class="ft-step2-banner-panel">
        <div class="ft-banner-card">
          <div class="ft-banner-card__header">
            <div>
              <h3 class="ft-banner-card__title">Social banner <span class="ft-tooltip-icon" title="Social media card">?</span></h3>
              <p class="ft-banner-card__sub">
                Can be shared on social media platforms (through a link or a downloadable banner from the Post page)
              </p>
            </div>
          </div>

          <!-- Switch Toggle -->
          <div class="ft-banner-card__toggle-row">
            <label class="ft-switch">
              <input type="checkbox" v-model="includeQrCode" />
              <span class="ft-switch__slider"></span>
            </label>
            <span class="ft-switch__label">Include QR code linking to LFG post</span>
          </div>

          <!-- Banner Artwork Carousel Image -->
          <div class="ft-banner-card__art-wrap">
            <button type="button" class="ft-banner-card__arrow ft-banner-card__arrow--left">
              ‹
            </button>
            <img
              :src="artworkUrl"
              alt="Social Banner Artwork"
              class="ft-banner-card__art-img"
            />
            <button type="button" class="ft-banner-card__arrow ft-banner-card__arrow--right">
              ›
            </button>
          </div>

          <!-- Live Card Banner Preview -->
          <div class="ft-live-banner">
            <div class="ft-live-banner__top">
              <div class="ft-live-banner__game">
                <span class="ft-live-banner__game-icon" v-html="selectedGameObj?.icon"></span>
                <div>
                  <div class="ft-live-banner__game-title">{{ (form.game || 'APEX LEGENDS').toUpperCase() }}</div>
                  <div class="ft-live-banner__platform">{{ form.platform.toUpperCase() }}</div>
                </div>
              </div>
            </div>

            <div class="ft-live-banner__body">
              <div class="ft-live-banner__user-row">
                <div class="ft-live-banner__avatar">P</div>
                <div>
                  <div class="ft-live-banner__username">piku786</div>
                  <div class="ft-live-banner__langs">🌐 {{ form.languages.join(', ') || 'English' }}</div>
                  <div v-if="form.goals.length > 0" class="ft-live-banner__goal-tag">
                    🥇 {{ form.goals[0] }}
                  </div>
                </div>
              </div>
              <img :src="artworkUrl" class="ft-live-banner__thumb" alt="Thumb" />
            </div>

            <div class="ft-live-banner__footer">
              <span>Created on QueueUp.gg</span>
              <span>piku786</span>
            </div>
          </div>
        </div>

        <!-- Publish Listing Action -->
        <div class="ft-step2-actions">
          <button class="ft-wizard__btn-publish" @click="handlePublish">
            Publish listing
          </button>
        </div>
      </div>
    </div>
    </div>

    <!-- Active Session Page View (after publishing & starting session) -->
    <DashboardActiveListingView
      v-if="isSubmitted"
      :post="activeListingPost"
      :artwork-url="artworkUrl"
      @back="isSubmitted = false; currentStep = 1"
    />

    <!-- Listing Live Popup Modal -->
    <DashboardListingLiveModal
      :is-open="isLiveModalOpen"
      :is-submitting="isPublishing"
      @close="isLiveModalOpen = false"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useDashboardStore } from '~/stores/dashboard'

const store = useDashboardStore()

defineEmits<{
  (e: 'openInvite', mate: any): void
}>()

const currentStep = ref(1)
const isSubmitted = ref(false)
const includeQrCode = ref(false)
const artworkUrl = ref('/images/gamer_banner_artwork.png')

const gameDropdownOpen = ref(false)
const skillDropdownOpen = ref(false)
const gameModeDropdownOpen = ref(false)
const rankDropdownOpen = ref(false)

const gameDropdownRef = ref<HTMLElement | null>(null)
const skillDropdownRef = ref<HTMLElement | null>(null)
const gameModeDropdownRef = ref<HTMLElement | null>(null)
const rankDropdownRef = ref<HTMLElement | null>(null)

const selectedLanguageInput = ref('')

const form = reactive({
  game: 'Apex Legends',
  platform: 'xbox',
  hasMic: true,
  languages: ['English', 'Arabic'],
  description: '',
  skill: '',
  goals: ['Competitive'],
  playstyle: [] as string[],
  gameMode: '',
  rank: '',
  favoriteLegend: '',
  region: '',
  message: '',
})

interface IconOption {
  name: string
  icon: string
}

const games: IconOption[] = [
  {
    name: 'Apex Legends',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2L2 22h4.5l2.5-5h6l2.5 5H22L12 2zm0 6.5l2.2 4.5h-4.4L12 8.5z"/></svg>`,
  },
  {
    name: 'Arc Raiders',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M3 20L10 4h3.5l-7 16H3zm6.5 0l7-16h3.5l-7 16h-3.5z"/></svg>`,
  },
  {
    name: 'Battlefield 6',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M4 4h6a4 4 0 0 1 0 8H4V4zm0 8h7a4 4 0 0 1 0 8H4v-8zm13-8a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3 3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2V4h2z"/></svg>`,
  },
  {
    name: 'COD Warzone 2',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M2 6h20v4H2V6zm0 8h20v4H2v-4z"/></svg>`,
  },
  {
    name: 'Call of Duty: Black Ops 7',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M5 4h14l-6 16H9L15 8H5V4z"/></svg>`,
  },
  {
    name: 'Counter Strike 2',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M4 4h4v3H4V4zm0 5h4v11H4V9zm6-5h10v3H10V4zm0 5h10v3H10V9zm0 5h10v6H10v-6z"/></svg>`,
  },
  {
    name: 'Deadlock',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  },
  {
    name: 'Destiny 2',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2L4 7v5c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V7l-8-5zm0 3l5 3.1v3.9c0 3.2-2.2 6.2-5 6.8-2.8-.6-5-3.6-5-6.8V8.1L12 5z"/></svg>`,
  },
  {
    name: 'Dota 2',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M3 3h18v18H3V3zm3 3v4l4-4H6zm12 12v-4l-4 4h4zM7.5 16.5l9-9"/></svg>`,
  },
  {
    name: 'Fortnite',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M4 3h16v4H10v4h8v4H10v6H4V3z"/></svg>`,
  },
  {
    name: 'League of Legends',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 7v10h6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    name: 'Valorant',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M2 4h6.5L22 20h-6.5L2 4zm13.5 0H22v6.5L15.5 4z"/></svg>`,
  },
]

const skills: IconOption[] = [
  { name: 'Beginner', icon: '🎮' },
  { name: 'Intermediate', icon: '🎮' },
  { name: 'Experienced', icon: '🎮' },
  { name: 'Veteran', icon: '🎮' },
  { name: 'Pro', icon: '🎮' },
]

const goals = [
  { name: 'Competitive', icon: '🥇' },
  { name: 'Casual fun', icon: '🍕' },
  { name: 'Skill improvement', icon: '🎓' },
  { name: 'Friendship', icon: '✌️' },
]

const playstyles = [
  { name: 'Action seeker', icon: '☠️' },
  { name: 'Smart survivor', icon: '🛡️' },
  { name: 'Helpful hero', icon: '⚔️' },
  { name: 'Adaptive warrior', icon: '🗡️' },
]

const gameModes: IconOption[] = [
  { name: 'BR', icon: '🎯' },
  { name: 'BR (Ranked)', icon: '🏆' },
  { name: 'Mixtape', icon: '🎧' },
  { name: 'Tournaments', icon: '🎖️' },
  { name: 'Firing Range', icon: '🎯' },
  { name: 'Limited Time Modes', icon: '⏳' },
]

const rankOptions: IconOption[] = [
  { name: 'Bronze', icon: '🥉' },
  { name: 'Silver', icon: '🥈' },
  { name: 'Gold', icon: '🥇' },
  { name: 'Platinum', icon: '💎' },
  { name: 'Diamond', icon: '💎' },
  { name: 'Master', icon: '👑' },
  { name: 'Apex Predator', icon: '🔴' },
]

const legends = ['Wraith', 'Octane', 'Bloodhound', 'Pathfinder', 'Horizon', 'Bangalore', 'Lifeline', 'Seer']
const regions = ['NA East', 'NA West', 'EU Central', 'EU West', 'Asia', 'Oceania', 'South America']

const selectedGameObj = computed(() => games.find(g => g.name === form.game) || games[0])
const selectedSkillObj = computed(() => skills.find(s => s.name === form.skill) || null)
const selectedGameModeObj = computed(() => gameModes.find(gm => gm.name === form.gameMode) || null)
const selectedRankObj = computed(() => rankOptions.find(r => r.name === form.rank) || null)

function selectGame(gameName: string) {
  form.game = gameName
  gameDropdownOpen.value = false
}

function toggleGoal(goalName: string) {
  const index = form.goals.indexOf(goalName)
  if (index > -1) {
    form.goals.splice(index, 1)
  } else {
    form.goals.push(goalName)
  }
}

function togglePlaystyle(styleName: string) {
  const index = form.playstyle.indexOf(styleName)
  if (index > -1) {
    form.playstyle.splice(index, 1)
  } else {
    form.playstyle.push(styleName)
  }
}

function handleOutsideClick(event: MouseEvent) {
  const target = event.target as Node
  if (gameDropdownRef.value && !gameDropdownRef.value.contains(target)) gameDropdownOpen.value = false
  if (skillDropdownRef.value && !skillDropdownRef.value.contains(target)) skillDropdownOpen.value = false
  if (gameModeDropdownRef.value && !gameModeDropdownRef.value.contains(target)) gameModeDropdownOpen.value = false
  if (rankDropdownRef.value && !rankDropdownRef.value.contains(target)) rankDropdownOpen.value = false
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
})

const platforms = [
  { id: 'playstation', name: 'PlayStation', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17.5C2 17.5 7.5 16 11 16.5V20.5C8 20.5 3.5 21 2 17.5Z"/><path d="M12.5 4.5V16.5C16.5 16 22 17.5 22 17.5C22 17.5 20.5 14 17.5 14C14.5 14 12.5 15.5 12.5 16.5V4.5Z"/></svg>` },
  { id: 'xbox', name: 'Xbox', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M6.5 7.5C9 10 10 13.5 12 17.5C14 13.5 15 10 17.5 7.5"/></svg>` },
  { id: 'mobile', name: 'Mobile', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>` },
  { id: 'pc', name: 'PC', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>` },
  { id: 'switch', name: 'Nintendo Switch', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="9" y1="5" x2="9" y2="19"/><circle cx="5.5" cy="9.5" r="1"/><circle cx="18.5" cy="14.5" r="1"/></svg>` },
]

const popularLanguages = [
  { name: 'English', native: 'English' },
  { name: 'Spanish', native: 'español' },
  { name: 'Russian', native: 'русский' },
  { name: 'German', native: 'Deutsch' },
  { name: 'Arabic', native: 'العربية' },
]

const availableLanguages = [
  ...popularLanguages,
  { name: 'French', native: 'français' },
  { name: 'Portuguese', native: 'português' },
  { name: 'Japanese', native: '日本語' },
  { name: 'Korean', native: '한국어' },
]

function toggleLanguage(langName: string) {
  const index = form.languages.indexOf(langName)
  if (index > -1) form.languages.splice(index, 1)
  else form.languages.push(langName)
}

function addLanguage(langName: string) {
  if (langName && !form.languages.includes(langName)) form.languages.push(langName)
  selectedLanguageInput.value = ''
}

const isLiveModalOpen = ref(false)
const isPublishing = ref(false)
const activeListingPost = ref<any>(null)

function handlePublish() {
  isLiveModalOpen.value = true
}

async function handleModalSubmit(data: any) {
  const platformMap: Record<string, string> = {
    playstation: 'PlayStation',
    xbox: 'Xbox',
    mobile: 'Mobile',
    pc: 'PC',
    switch: 'Nintendo Switch',
  }
  const chosenPlatform = platformMap[form.platform?.toLowerCase()] || form.platform || 'PC'

  // Flavor fields with no dedicated backend column get folded into the
  // description so they aren't silently dropped when the listing is saved.
  const extras: string[] = []
  if (form.goals.length) extras.push(`Goals: ${form.goals.join(', ')}`)
  if (form.playstyle.length) extras.push(`Playstyle: ${form.playstyle.join(', ')}`)
  if (form.favoriteLegend) extras.push(`Main: ${form.favoriteLegend}`)
  if (form.languages.length) extras.push(`Languages: ${form.languages.join(', ')}`)

  const baseDescription = form.description && form.description.trim()
    ? form.description.trim()
    : 'Looking for teammates to play together!'
  const fullMessage = extras.length ? `${baseDescription}\n\n${extras.join(' · ')}` : baseDescription

  isPublishing.value = true
  const created = await store.addLfgPost({
    game: form.game || 'Apex Legends',
    gameMode: form.gameMode || 'Ranked',
    roleNeeded: 'Flex',
    message: fullMessage,
    micRequired: form.hasMic,
    region: form.region || 'NA',
    platform: chosenPlatform,
    rank: form.rank,
    skillLevel: form.skill,
  })
  isPublishing.value = false

  // If it didn't actually save, keep the modal open so the error toast is
  // visible and the user can retry instead of seeing a fake "live" screen.
  if (!created) return

  activeListingPost.value = created
  isLiveModalOpen.value = false
  isSubmitted.value = true
}

const matchedTeammates = computed(() => {
  if (!form.game) return store.teammates
  return store.teammates.filter(m => m.game.toLowerCase() === form.game.toLowerCase() || m.game.includes('Apex') || m.game.includes('Valorant'))
})
</script>

<style scoped>
/* ── Main Container ───────────────────────────────────── */
.ft-wizard {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 14px;
  padding: 32px 36px;
  width: 100%;
  min-height: calc(100vh - 110px);
  display: flex;
  flex-direction: column;
}

/* ── Title ────────────────────────────────────────────── */
.ft-wizard__title {
  font-size: 26px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 24px;
  letter-spacing: -0.3px;
}

/* ── Stepper ──────────────────────────────────────────── */
.ft-wizard__stepper {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
}

.ft-wizard__step {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.4);
}

.ft-wizard__step--active {
  color: #ffffff;
}

.ft-wizard__step-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
}

.ft-wizard__step--active .ft-wizard__step-num {
  border-color: #ffffff;
  background: #ffffff;
  color: #11121a;
}

.ft-wizard__step-label {
  font-size: 14px;
  font-weight: 500;
}

.ft-wizard__step-line {
  flex: 1;
  max-width: 180px;
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
}

.ft-wizard__step-line--active {
  background: #4044ed;
}

/* ── Step 1 Layout ────────────────────────────────────── */
.ft-wizard__content {
  display: flex;
  flex-direction: column;
  gap: 22px;
  max-width: 580px;
}

.ft-wizard__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ft-wizard__label {
  font-size: 13.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  gap: 4px;
}

.ft-tooltip-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.6);
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: help;
}

.ft-wizard__req {
  color: #ef4444;
}

/* ── Step 2 Layout ────────────────────────────────────── */
.ft-step2-layout {
  display: flex;
  gap: 36px;
  width: 100%;
}

.ft-step2-form {
  flex: 1.1;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.ft-step2-banner-panel {
  flex: 0.9;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ── Chip Rows ────────────────────────────────────────── */
.ft-wizard__chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ft-wizard__chip {
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 7px 14px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.18s ease;
  font-family: inherit;
}

.ft-wizard__chip:hover {
  border-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.ft-wizard__chip--active {
  background: rgba(64, 68, 237, 0.2);
  border-color: #4044ed;
  color: #ffffff;
}

/* ── Custom Dropdowns ─────────────────────────────────── */
.ft-dropdown {
  position: relative;
  width: 100%;
}

.ft-dropdown__trigger {
  width: 100%;
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 10px 16px;
  color: #ffffff;
  font-size: 14px;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ft-dropdown__trigger:hover {
  border-color: rgba(255, 255, 255, 0.18);
}

.ft-dropdown__trigger--active {
  border-color: #4044ed;
  box-shadow: 0 0 0 3px rgba(64, 68, 237, 0.2);
}

.ft-dropdown__selected {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ft-dropdown__text {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
}

.ft-dropdown__placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.ft-dropdown__arrow {
  color: rgba(255, 255, 255, 0.4);
  transition: transform 0.2s ease;
}

.ft-dropdown__arrow--open {
  transform: rotate(180deg);
}

.ft-dropdown__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 100;
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 6px;
  max-height: 280px;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.ft-dropdown__item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 12px;
  border-radius: 8px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.15s ease;
}

.ft-dropdown__item:hover {
  background: rgba(255, 255, 255, 0.07);
  color: #ffffff;
}

.ft-dropdown__item--selected {
  background: rgba(64, 68, 237, 0.2);
  color: #ffffff;
  font-weight: 600;
}

.ft-dropdown__icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* ── Standard Select & Textarea ───────────────────────── */
.ft-wizard__select-wrap {
  position: relative;
  width: 100%;
}

.ft-wizard__select {
  width: 100%;
  appearance: none;
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 11px 16px;
  color: #ffffff;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

.ft-wizard__select:focus {
  border-color: #4044ed;
}

.ft-wizard__select-arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
}

.ft-wizard__textarea {
  width: 100%;
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 12px 16px;
  color: #ffffff;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s;
}

.ft-wizard__textarea:focus {
  border-color: #4044ed;
}

/* ── Platform Row ─────────────────────────────────────── */
.ft-wizard__platform-row {
  display: flex;
  gap: 10px;
}

.ft-wizard__platform-btn {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.ft-wizard__platform-btn--active {
  background: rgba(64, 68, 237, 0.18);
  border-color: #4044ed;
  color: #ffffff;
}

/* ── Mic Row ──────────────────────────────────────────── */
.ft-wizard__mic-row {
  display: flex;
  gap: 10px;
}

.ft-wizard__mic-btn {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.ft-wizard__mic-btn--active {
  background: rgba(64, 68, 237, 0.18);
  border-color: #4044ed;
  color: #ffffff;
}

/* ── Languages Tags ───────────────────────────────────── */
.ft-wizard__lang-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.ft-wizard__lang-popular-label {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}

.ft-wizard__lang-tag {
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 6px 14px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12.5px;
  cursor: pointer;
}

.ft-wizard__lang-tag--selected {
  background: rgba(64, 68, 237, 0.2);
  border-color: #4044ed;
  color: #818cf8;
}

/* ── Social Banner Card (Right Column) ────────────────── */
.ft-banner-card {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ft-banner-card__title {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
}

.ft-banner-card__sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.4;
  margin-top: 4px;
}

.ft-banner-card__toggle-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Toggle Switch */
.ft-switch {
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
}

.ft-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.ft-switch__slider {
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: rgba(255, 255, 255, 0.2);
  transition: 0.3s;
  border-radius: 20px;
}

.ft-switch__slider:before {
  position: absolute;
  content: "";
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

.ft-switch input:checked + .ft-switch__slider {
  background-color: #4044ed;
}

.ft-switch input:checked + .ft-switch__slider:before {
  transform: translateX(16px);
}

.ft-switch__label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

/* Banner Art Carousel */
.ft-banner-card__art-wrap {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  height: 200px;
}

.ft-banner-card__art-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ft-banner-card__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: #ffffff;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.ft-banner-card__arrow--left { left: 8px; }
.ft-banner-card__arrow--right { right: 8px; }

/* Live Banner Preview Card */
.ft-live-banner {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%);
  border-radius: 10px;
  padding: 14px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.ft-live-banner__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ft-live-banner__game {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ft-live-banner__game-icon {
  width: 20px;
  height: 20px;
}

.ft-live-banner__game-title {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.ft-live-banner__platform {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.7);
}

.ft-live-banner__body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 10px 12px;
}

.ft-live-banner__user-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ft-live-banner__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #06b6d4;
  color: #ffffff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ft-live-banner__username {
  font-size: 13px;
  font-weight: 700;
}

.ft-live-banner__langs {
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.7);
}

.ft-live-banner__goal-tag {
  font-size: 10px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 2px 8px;
  margin-top: 4px;
  display: inline-block;
}

.ft-live-banner__thumb {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  object-fit: cover;
}

.ft-live-banner__footer {
  display: flex;
  justify-content: space-between;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.5);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 6px;
}

/* Actions */
.ft-wizard__actions {
  margin-top: 16px;
  display: flex;
  justify-content: center;
}

.ft-step2-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.ft-wizard__btn-next {
  width: 140px;
  padding: 11px 0;
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(64, 68, 237, 0.4);
}

.ft-wizard__btn-publish {
  padding: 12px 32px;
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(64, 68, 237, 0.45);
  transition: all 0.2s ease;
}

.ft-wizard__btn-publish:hover {
  background: #3337db;
  transform: translateY(-1px);
}

/* ── Results / Published View ─────────────────────────── */
.ft-wizard__results {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ft-wizard__results-banner {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.ft-wizard__success-icon {
  font-size: 28px;
}

.ft-wizard__results-banner h2 {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
}

.ft-wizard__results-banner p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.ft-wizard__btn-reset {
  margin-left: auto;
  background: #181924;
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ft-wizard__results-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

/* Transitions */
.dropdown-slide-enter-active,
.dropdown-slide-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.dropdown-slide-enter-from,
.dropdown-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 900px) {
  .ft-step2-layout {
    flex-direction: column;
  }
}

@media (max-width: 600px) {
  .ft-wizard {
    padding: 18px 16px;
    min-height: 0;
  }

  .ft-wizard__title {
    font-size: 21px;
    margin-bottom: 18px;
  }

  .ft-wizard__stepper {
    margin-bottom: 22px;
  }

  .ft-wizard__step-line {
    max-width: 60px;
  }

  .ft-wizard__platform-row,
  .ft-wizard__mic-row {
    flex-wrap: wrap;
  }

  .ft-wizard__results-grid {
    grid-template-columns: 1fr;
  }

  .ft-wizard__results-banner {
    flex-wrap: wrap;
    padding: 16px;
  }

  .ft-wizard__btn-reset {
    margin-left: 0;
  }

  .ft-banner-card {
    padding: 16px;
  }

  .ft-banner-card__art-wrap {
    height: 160px;
  }
}

@media (max-width: 400px) {
  .ft-wizard__platform-btn,
  .ft-wizard__mic-btn {
    width: 40px;
    height: 40px;
  }

  .ft-wizard__btn-next {
    width: 100%;
  }

  .ft-step2-actions {
    justify-content: stretch;
  }

  .ft-wizard__btn-publish {
    width: 100%;
  }
}
</style>
