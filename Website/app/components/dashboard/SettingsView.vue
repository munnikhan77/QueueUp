<template>
  <div class="settings-view">
    <!-- Sub Navigation Bar -->
    <div class="settings-view__subnav">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="settings-view__subnav-btn"
        :class="{ 'settings-view__subnav-btn--active': activeTab === tab }"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <!-- TAB 1: PROFILE -->
    <div v-if="activeTab === 'Profile'" class="settings-view__profile-container">
      <!-- Avatar Section -->
      <div class="settings-view__avatar-wrapper">
        <img
          v-if="avatarUrl"
          :src="avatarUrl"
          alt="Avatar"
          class="settings-view__avatar settings-view__avatar--image"
        />
        <div
          v-else
          class="settings-view__avatar"
          :style="{ background: avatarColor }"
        >
          {{ avatarInitial }}
        </div>
        <input
          ref="avatarInput"
          type="file"
          accept="image/*"
          class="settings-view__avatar-input"
          @change="handleAvatarChange"
        />
        <button class="settings-view__change-avatar-btn" @click="avatarInput?.click()">
          Change avatar
        </button>
      </div>

      <!-- Form Fields -->
      <div class="settings-view__form">
        <!-- Row 1: Username & Country -->
        <div class="settings-view__form-row settings-view__form-row--2col">
          <div class="settings-view__field">
            <label class="settings-view__label">User name</label>
            <input
              v-model="username"
              type="text"
              class="settings-view__input"
              placeholder="User6743"
            />
          </div>
          <div class="settings-view__field">
            <label class="settings-view__label">Country</label>
            <div class="settings-view__select-wrap">
              <select v-model="country" class="settings-view__select">
                <option value="">Select country</option>
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="UK">United Kingdom</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
                <option value="NP">Nepal</option>
                <option value="SA">Saudi Arabia</option>
              </select>
              <svg class="settings-view__select-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Row 2: Date of Birth & Gender -->
        <div class="settings-view__form-row settings-view__form-row--2col">
          <div class="settings-view__field">
            <label class="settings-view__label">
              Date of birth
              <span class="settings-view__help-icon" title="Required for account verification">?</span>
            </label>
            <input
              v-model="dob"
              type="text"
              class="settings-view__input"
              placeholder="DD / MM / YYYY"
            />
          </div>
          <div class="settings-view__field">
            <label class="settings-view__label">Gender</label>
            <div class="settings-view__select-wrap">
              <select v-model="gender" class="settings-view__select">
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="nonbinary">Non-binary</option>
                <option value="other">Prefer not to say</option>
              </select>
              <svg class="settings-view__select-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Row 3: Games -->
        <div class="settings-view__field">
          <label class="settings-view__label">Games</label>
          <div class="settings-view__select-wrap">
            <select class="settings-view__select" @change="handleAddGame">
              <option value="">Select</option>
              <option value="Apex Legends">Apex Legends</option>
              <option value="Valorant">Valorant</option>
              <option value="Call of Duty">Call of Duty</option>
              <option value="Counter-Strike 2">Counter-Strike 2</option>
              <option value="Overwatch 2">Overwatch 2</option>
              <option value="League of Legends">League of Legends</option>
            </select>
            <div class="settings-view__select-icons-right">
              <span class="settings-view__clear-icon">✕</span>
              <svg class="settings-view__select-icon-inline" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
          <!-- Selected Games Tags -->
          <div class="settings-view__tags-row">
            <span
              v-for="game in selectedGames"
              :key="game"
              class="settings-view__chip"
            >
              {{ game }}
              <button class="settings-view__chip-remove" @click="removeGame(game)">✕</button>
            </span>
          </div>
        </div>

        <!-- Row 4: Languages -->
        <div class="settings-view__field">
          <label class="settings-view__label">Languages</label>
          <div class="settings-view__select-wrap">
            <select class="settings-view__select" @change="handleAddLanguage">
              <option value="">Select language</option>
              <option value="English (English)">English (English)</option>
              <option value="Spanish (español)">Spanish (español)</option>
              <option value="Russian (русский)">Russian (русский)</option>
              <option value="German (Deutsch)">German (Deutsch)</option>
              <option value="Arabic (العربية)">Arabic (العربية)</option>
            </select>
            <svg class="settings-view__select-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>

          <!-- Popular Languages Quick Click Pills -->
          <div class="settings-view__quick-langs">
            <span class="settings-view__quick-label">Popular</span>
            <button
              v-for="lang in popularLanguages"
              :key="lang"
              class="settings-view__quick-pill"
              :class="{ 'settings-view__quick-pill--active': selectedLanguages.includes(lang) }"
              @click="toggleLanguage(lang)"
            >
              + {{ lang }}
            </button>
          </div>

          <!-- Selected Languages Tags -->
          <div class="settings-view__tags-row">
            <span
              v-for="lang in selectedLanguages"
              :key="lang"
              class="settings-view__chip"
            >
              {{ lang }}
              <button class="settings-view__chip-remove" @click="removeLanguage(lang)">✕</button>
            </span>
          </div>
        </div>

        <!-- Row 5: Interests -->
        <div class="settings-view__field">
          <label class="settings-view__label">Interests</label>
          <div class="settings-view__select-wrap">
            <select v-model="interest" class="settings-view__select">
              <option value="">Select Interest</option>
              <option value="Competitive LFG">Competitive LFG</option>
              <option value="Casual Gaming">Casual Gaming</option>
              <option value="Tournament Scrims">Tournament Scrims</option>
              <option value="Content Creation">Content Creation</option>
            </select>
            <svg class="settings-view__select-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>

        <!-- Row 6: About me -->
        <div class="settings-view__field">
          <label class="settings-view__label">About me</label>
          <textarea
            v-model="aboutMe"
            rows="6"
            class="settings-view__textarea"
          ></textarea>
        </div>

        <!-- Action Buttons -->
        <div class="settings-view__actions">
          <button class="settings-view__btn-cancel" :disabled="isSaving" @click="handleCancel">
            Cancel
          </button>
          <button class="settings-view__btn-save" :disabled="isSaving" @click="handleSave">
            {{ isSaving ? 'Saving…' : 'Save' }}
          </button>
        </div>
      </div>
    </div>

    <!-- TAB 2: ACCOUNT -->
    <div v-else-if="activeTab === 'Account'" class="settings-view__content">
      <!-- Section 1: Linked Accounts -->
      <div class="settings-view__section-card">
        <h3 class="settings-view__section-title">Linked accounts</h3>
        <div class="settings-view__list">
          <div
            v-for="acc in linkedAccounts"
            :key="acc.id"
            class="settings-view__row-item"
          >
            <div class="settings-view__item-left">
              <span class="settings-view__service-icon" v-html="acc.iconSvg"></span>
              <span class="settings-view__service-name">{{ acc.name }}</span>
            </div>
            <label class="settings-view__switch">
              <input type="checkbox" v-model="acc.connected" />
              <span class="settings-view__slider"></span>
            </label>
          </div>
        </div>
      </div>

      <!-- Section 2: Edit Visibility -->
      <div class="settings-view__section-card">
        <h3 class="settings-view__section-title">Edit visibility</h3>
        <p class="settings-view__section-sub">
          Customize your privacy by choosing whether to display your IDs in LFG posts and banners
        </p>
        <div class="settings-view__list">
          <div
            v-for="item in visibilityList"
            :key="item.name"
            class="settings-view__row-item"
          >
            <div class="settings-view__item-left">
              <span class="settings-view__service-icon" v-html="item.iconSvg"></span>
              <span class="settings-view__service-name">{{ item.name }}</span>
            </div>
            <span class="settings-view__status-text">Not Linked</span>
          </div>
        </div>
      </div>

      <!-- Section 3: Game stats & activity -->
      <div class="settings-view__section-card">
        <h3 class="settings-view__section-title">Game stats & activity</h3>
        <p class="settings-view__section-sub">
          Choose what appears on your profile, posts and in Discover. Turn a source off to hide it without unlinking the account.
        </p>

        <div class="settings-view__toggle-banner">
          <div>
            <div class="settings-view__banner-title">Show my game stats to others</div>
            <div class="settings-view__banner-sub">Turn off to hide all your game stats from other players.</div>
          </div>
          <label class="settings-view__switch">
            <input type="checkbox" v-model="showStatsToOthers" />
            <span class="settings-view__slider"></span>
          </label>
        </div>

        <div class="settings-view__list">
          <div class="settings-view__row-item">
            <div class="settings-view__item-left">
              <span class="settings-view__service-icon" v-html="riotIconSvg"></span>
              <div>
                <div class="settings-view__service-name">Riot Games</div>
                <div class="settings-view__item-desc">Solo/Duo and Flex rank, LP and win rate.</div>
              </div>
            </div>
            <span class="settings-view__status-text">Not Linked</span>
          </div>

          <div class="settings-view__row-item">
            <div class="settings-view__item-left">
              <span class="settings-view__service-icon" v-html="steamIconSvg"></span>
              <div>
                <div class="settings-view__service-name">Steam</div>
                <div class="settings-view__item-desc">Dota 2 / CS2 stats and hours played.</div>
              </div>
            </div>
            <span class="settings-view__status-text">Not Linked</span>
          </div>

          <div class="settings-view__row-item">
            <div class="settings-view__item-left">
              <span class="settings-view__service-icon" v-html="discordIconSvg"></span>
              <div>
                <div class="settings-view__service-name">Discord</div>
                <div class="settings-view__item-desc">Live presence shown on your card and profile.</div>
              </div>
            </div>
            <span class="settings-view__status-text">Not Linked</span>
          </div>
        </div>
      </div>

      <!-- Section 4: Time -->
      <div class="settings-view__section-card">
        <h3 class="settings-view__section-title">Time</h3>

        <div class="settings-view__time-row">
          <div>
            <div class="settings-view__field-label">Timezone</div>
            <div class="settings-view__green-text">Current time: {{ currentTime }} (GMT+6)</div>
          </div>
          <div class="settings-view__select-wrap settings-view__select-wrap--sm">
            <select v-model="timezone" class="settings-view__select">
              <option value="GMT+6">GMT+6</option>
              <option value="GMT+0">GMT+0</option>
              <option value="GMT-5">GMT-5</option>
              <option value="GMT+5:45">GMT+5:45</option>
            </select>
            <svg class="settings-view__select-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>

        <div class="settings-view__time-row">
          <div class="settings-view__field-label">Time format</div>
          <div class="settings-view__radio-group">
            <label class="settings-view__radio-label">
              <input type="radio" v-model="timeFormat" value="12H" />
              <span>12H</span>
            </label>
            <label class="settings-view__radio-label">
              <input type="radio" v-model="timeFormat" value="24H" />
              <span>24H</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Section 5: Account & security -->
      <div class="settings-view__section-card">
        <h3 class="settings-view__section-title">Account & security</h3>

        <div class="settings-view__security-row">
          <span>Password</span>
          <button class="settings-view__link-btn">Change</button>
        </div>

        <div class="settings-view__security-row">
          <div>
            <span>Email</span>
            <div class="settings-view__email-text">{{ email }}</div>
          </div>
          <button class="settings-view__link-btn">Change</button>
        </div>

        <div class="settings-view__security-row settings-view__security-row--danger">
          <span>Delete account & data</span>
          <button class="settings-view__btn-delete">Delete account</button>
        </div>
      </div>
    </div>

    <!-- TAB 3: NOTIFICATIONS -->
    <div v-else-if="activeTab === 'Notifications'" class="settings-view__content">
      <div class="settings-view__notif-header">
        <h2 class="settings-view__notif-title">Notifications</h2>
        <p class="settings-view__notif-sub">Choose how you want to be notified about activity on Teamplay.</p>
      </div>

      <!-- Email Notifications Card -->
      <div class="settings-view__section-card">
        <div class="settings-view__card-header-row">
          <div class="settings-view__header-icon-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <span class="settings-view__card-title">Email</span>
          </div>
          <span class="settings-view__badge-pill">2/2 ON</span>
        </div>

        <div class="settings-view__notif-item">
          <div>
            <div class="settings-view__notif-item-title">Activity</div>
            <div class="settings-view__notif-item-sub">Receive emails about new comments, sessions, chat messages, and other activity.</div>
          </div>
          <label class="settings-view__switch">
            <input type="checkbox" v-model="notifActivity" />
            <span class="settings-view__slider"></span>
          </label>
        </div>

        <div class="settings-view__notif-item">
          <div>
            <div class="settings-view__notif-item-title">Newsletters and digests</div>
            <div class="settings-view__notif-item-sub">Product announcements and weekly digests. Turning this off does not affect notifications about your own activity.</div>
          </div>
          <label class="settings-view__switch">
            <input type="checkbox" v-model="notifNewsletters" />
            <span class="settings-view__slider"></span>
          </label>
        </div>
      </div>

      <!-- Push Notifications Card -->
      <div class="settings-view__section-card">
        <div class="settings-view__card-header-row">
          <div class="settings-view__header-icon-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span class="settings-view__card-title">Push</span>
          </div>
          <span class="settings-view__badge-pill">ON</span>
        </div>

        <div class="settings-view__notif-item">
          <div>
            <div class="settings-view__notif-item-title">Browser push</div>
            <div class="settings-view__notif-item-sub">Get browser push notifications about new activity on this device.</div>
          </div>
          <label class="settings-view__switch">
            <input type="checkbox" v-model="notifPush" />
            <span class="settings-view__slider"></span>
          </label>
        </div>
      </div>

      <!-- Discord DM Card -->
      <div class="settings-view__section-card">
        <div class="settings-view__card-header-row">
          <div class="settings-view__header-icon-title">
            <span class="settings-view__service-icon" v-html="discordIconSvg"></span>
            <span class="settings-view__card-title">Discord DM</span>
          </div>
          <span class="settings-view__badge-pill settings-view__badge-pill--muted">NOT CONNECTED</span>
        </div>

        <div class="settings-view__notif-item">
          <div>
            <div class="settings-view__notif-item-title">Bot direct messages</div>
            <div class="settings-view__notif-item-sub">Connect your Discord account to receive bot DMs.</div>
          </div>
          <label class="settings-view__switch">
            <input type="checkbox" v-model="notifDiscordDm" disabled />
            <span class="settings-view__slider settings-view__slider--disabled"></span>
          </label>
        </div>

        <!-- Connect Banner inside card -->
        <div class="settings-view__discord-banner">
          <span class="settings-view__banner-banner-text">Connect Discord and jump into voice in one click.</span>
          <button class="settings-view__btn-connect-discord">Connect Discord</button>
        </div>
      </div>

      <!-- Bottom Disclaimer Subtext -->
      <div class="settings-view__notif-footer-text">
        Account security messages (password changes, email confirmation) and system announcements are always delivered, regardless of these settings.
      </div>

      <!-- Save -->
      <div class="settings-view__actions">
        <button
          class="settings-view__btn-save"
          :disabled="notificationsStore.preferencesSaving"
          @click="handleSaveNotificationPrefs"
        >
          {{ notificationsStore.preferencesSaving ? 'Saving…' : 'Save' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useDashboardStore } from '~/stores/dashboard'
import { useAuthStore } from '~/stores/auth'
import { useNotificationsStore } from '~/stores/notifications'

const store = useDashboardStore()
const authStore = useAuthStore()
const notificationsStore = useNotificationsStore()

const tabs = ['Profile', 'Account', 'Notifications'] as const
type TabType = typeof tabs[number]
const activeTab = ref<TabType>('Profile')

// Avatar — derived from the logged-in user instead of a static placeholder
const avatarInput = ref<HTMLInputElement | null>(null)
const avatarPreview = ref('')
const avatarFile = ref<File | null>(null)
const avatarUrl = computed(() => avatarPreview.value || authStore.user?.avatar || '')
const avatarInitial = computed(() =>
  authStore.user?.avatarInitial ||
  (username.value || authStore.user?.name || 'U').charAt(0).toUpperCase()
)
const avatarColor = computed(() => authStore.user?.avatarColor || '#22c55e')

function handleAvatarChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return

  avatarFile.value = file
  const reader = new FileReader()
  reader.onload = () => {
    avatarPreview.value = reader.result as string
  }
  reader.readAsDataURL(file)
}

// Form State (Profile) — seeded from the logged-in user so the form reflects
// what's actually saved instead of static placeholders.
const username = ref(authStore.user?.username || authStore.user?.name || '')
const country = ref(authStore.user?.country || '')
const dob = ref(authStore.user?.dob || '')
const gender = ref(authStore.user?.gender || '')
const selectedGames = ref<string[]>(authStore.user?.games ? [...authStore.user.games] : [])
const selectedLanguages = ref<string[]>(authStore.user?.languages ? [...authStore.user.languages] : [])
const popularLanguages = [
  'English (English)',
  'Spanish (español)',
  'Russian (русский)',
  'German (Deutsch)',
  'Arabic (العربية)',
]
const interest = ref(authStore.user?.interest || '')
const aboutMe = ref(authStore.user?.about_me || '')
const isSaving = ref(false)

function handleAddGame(e: Event) {
  const target = e.target as HTMLSelectElement
  if (target.value && !selectedGames.value.includes(target.value)) {
    selectedGames.value.push(target.value)
  }
  target.value = ''
}

function removeGame(game: string) {
  selectedGames.value = selectedGames.value.filter((g) => g !== game)
}

function handleAddLanguage(e: Event) {
  const target = e.target as HTMLSelectElement
  if (target.value && !selectedLanguages.value.includes(target.value)) {
    selectedLanguages.value.push(target.value)
  }
  target.value = ''
}

function toggleLanguage(lang: string) {
  const index = selectedLanguages.value.indexOf(lang)
  if (index > -1) selectedLanguages.value.splice(index, 1)
  else selectedLanguages.value.push(lang)
}

function removeLanguage(lang: string) {
  selectedLanguages.value = selectedLanguages.value.filter((l) => l !== lang)
}

async function handleSave() {
  isSaving.value = true
  try {
    const formData = new FormData()
    formData.append('username', username.value)
    formData.append('country', country.value)
    formData.append('dob', dob.value)
    formData.append('gender', gender.value)
    formData.append('interest', interest.value)
    formData.append('aboutMe', aboutMe.value)
    selectedGames.value.forEach((g) => formData.append('games[]', g))
    selectedLanguages.value.forEach((l) => formData.append('languages[]', l))
    if (avatarFile.value) formData.append('avatar', avatarFile.value)

    const response = await useApi<{ message: string; user: any }>('/account', {
      method: 'POST',
      body: formData,
    })

    authStore.updateUser(response.user)
    avatarFile.value = null
    avatarPreview.value = ''
    store.toastMessage = 'Settings saved successfully!'
  } catch (err: any) {
    store.toastMessage = err.response?._data?.message || err.message || 'Failed to save settings.'
  } finally {
    isSaving.value = false
    setTimeout(() => { store.toastMessage = '' }, 3000)
  }
}

function handleCancel() {
  username.value = authStore.user?.username || authStore.user?.name || ''
  country.value = authStore.user?.country || ''
  dob.value = authStore.user?.dob || ''
  gender.value = authStore.user?.gender || ''
  selectedGames.value = authStore.user?.games ? [...authStore.user.games] : []
  selectedLanguages.value = authStore.user?.languages ? [...authStore.user.languages] : []
  interest.value = authStore.user?.interest || ''
  aboutMe.value = authStore.user?.about_me || ''
  avatarFile.value = null
  avatarPreview.value = ''
}

// Account State
const email = ref(authStore.user?.email || '')
const timezone = ref('GMT+6')
const currentTime = ref('07:58')
const timeFormat = ref<'12H' | '24H'>('12H')
const showStatsToOthers = ref(true)

// Notifications State — seeded from the server once preferences load, so a
// visit before the fetch resolves shows sensible defaults instead of blanks.
const notifActivity = ref(true)
const notifNewsletters = ref(true)
const notifPush = ref(true)
const notifDiscordDm = ref(false)

onMounted(() => {
  notificationsStore.fetchPreferences()
})

watch(
  () => notificationsStore.preferences,
  (prefs) => {
    if (!prefs) return
    notifActivity.value = prefs.emailActivity
    notifNewsletters.value = prefs.emailDigest
    notifPush.value = prefs.push
  },
  { immediate: true }
)

async function handleSaveNotificationPrefs() {
  const ok = await notificationsStore.savePreferences({
    emailActivity: notifActivity.value,
    emailDigest: notifNewsletters.value,
    push: notifPush.value,
  })
  store.toastMessage = ok ? 'Notification settings saved!' : 'Failed to save notification settings.'
  setTimeout(() => { store.toastMessage = '' }, 3000)
}

// SVG Icons
const discordIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`

const googleIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 15.987 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>`

const steamIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.03 4.524 4.524s-2.03 4.524-4.524 4.524h-.105l-4.076 2.911c.005.074.009.148.009.224 0 1.876-1.52 3.396-3.396 3.396-1.535 0-2.834-1.018-3.256-2.417L.46 15.42C1.944 20.316 6.549 24 11.979 24c6.627 0 12-5.373 12-12s-5.373-12-12-12z"/></svg>`

const epicIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.014 3.754l6.096 1.83-1.782 11.458-4.314 3.204-4.314-3.204-1.782-11.458 6.096-1.83z"/></svg>`

const riotIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M1.44 9.6L0 17.28l12 6.72 12-6.72-1.44-7.68L12 16.32 1.44 9.6zM12 0L0 6.72l12 6.72 12-6.72L12 0z"/></svg>`

const linkedAccounts = ref([
  { id: 1, name: 'Discord', iconSvg: discordIconSvg, connected: false },
  { id: 2, name: email.value, iconSvg: googleIconSvg, connected: true },
  { id: 3, name: 'Steam', iconSvg: steamIconSvg, connected: false },
  { id: 4, name: 'Epic Games', iconSvg: epicIconSvg, connected: false },
  { id: 5, name: 'Riot Games', iconSvg: riotIconSvg, connected: false },
])

const visibilityList = ref([
  { name: 'Discord', iconSvg: discordIconSvg },
  { name: 'Steam', iconSvg: steamIconSvg },
  { name: 'Epic Games', iconSvg: epicIconSvg },
  { name: 'Riot Games', iconSvg: riotIconSvg },
])
</script>

<style scoped>
/* ── Settings Container ─────────────────────────────── */
.settings-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  padding-top: 4px;
}

/* ── Sub Navigation ──────────────────────────────────── */
.settings-view__subnav {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-bottom: 2px;
}

.settings-view__subnav-btn {
  position: relative;
  background: transparent;
  border: none;
  font-size: 14.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  padding: 6px 0 10px;
  cursor: pointer;
  transition: color 0.18s;
}

.settings-view__subnav-btn:hover {
  color: rgba(255, 255, 255, 0.85);
}

.settings-view__subnav-btn--active {
  color: #ffffff;
}

.settings-view__subnav-btn--active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2.5px;
  background: #5865f2;
  border-radius: 2px;
}

/* ── Content Body ────────────────────────────────────── */
.settings-view__content {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
}

/* ── TAB 1: PROFILE ──────────────────────────────────── */
.settings-view__profile-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 480px;
  padding-top: 10px;
}

.settings-view__avatar-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  margin-bottom: 24px;
}

.settings-view__avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  color: #ffffff;
  font-size: 68px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.settings-view__avatar--image {
  object-fit: cover;
}

.settings-view__avatar-input {
  display: none;
}

.settings-view__change-avatar-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 6px;
  padding: 10px 0;
  font-size: 13.5px;
  font-weight: 600;
  color: #5865f2;
  cursor: pointer;
  transition: all 0.18s;
  width: 100%;
  text-align: center;
}

.settings-view__change-avatar-btn:hover {
  border-color: #5865f2;
  background: rgba(88, 101, 242, 0.08);
}

.settings-view__form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.settings-view__form-row--2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.settings-view__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.settings-view__label {
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  gap: 4px;
}

.settings-view__help-icon {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  cursor: help;
}

.settings-view__input,
.settings-view__textarea {
  background: #141522;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 13px;
  color: #ffffff;
  outline: none;
  transition: border-color 0.18s;
  width: 100%;
  font-family: inherit;
}

.settings-view__input:focus,
.settings-view__textarea:focus,
.settings-view__select:focus {
  border-color: #5865f2;
}

.settings-view__select-wrap {
  position: relative;
  width: 100%;
}

.settings-view__select {
  appearance: none;
  background: #141522;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 10px 12px;
  padding-right: 32px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
  outline: none;
  width: 100%;
  cursor: pointer;
  font-family: inherit;
}

.settings-view__select-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
}

.settings-view__select-icons-right {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
}

.settings-view__clear-icon {
  font-size: 11px;
}

.settings-view__tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.settings-view__chip {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 4px 12px;
  font-size: 12px;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.settings-view__chip-remove {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.45);
  font-size: 11px;
  cursor: pointer;
  padding: 0;
}

.settings-view__chip-remove:hover {
  color: #ef4444;
}

.settings-view__quick-langs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
}

.settings-view__quick-label {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.4);
  margin-right: 4px;
}

.settings-view__quick-pill {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 3px 10px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.18s;
}

.settings-view__quick-pill:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.settings-view__quick-pill--active {
  background: rgba(88, 101, 242, 0.2);
  border-color: #5865f2;
  color: #ffffff;
}

.settings-view__textarea {
  resize: vertical;
  min-height: 120px;
}

.settings-view__actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
  align-items: center;
  width: 100%;
}

.settings-view__btn-cancel {
  background: transparent;
  border: none;
  color: #5865f2;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.18s;
}

.settings-view__btn-cancel:hover {
  opacity: 0.85;
}

.settings-view__btn-save {
  background: #3b42c4;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 12px;
  font-size: 14.5px;
  font-weight: 600;
  width: 100%;
  cursor: pointer;
  transition: background 0.18s;
  box-shadow: 0 4px 16px rgba(59, 66, 196, 0.35);
}

.settings-view__btn-save:hover:not(:disabled) {
  background: #3137a8;
}

.settings-view__btn-cancel:disabled,
.settings-view__btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ── TAB 2: ACCOUNT & TAB 3: NOTIFICATIONS ──────────── */
.settings-view__section-card {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.settings-view__section-title {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.settings-view__section-sub {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
  margin: -8px 0 4px 0;
  line-height: 1.4;
}

.settings-view__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.settings-view__row-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
}

.settings-view__item-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.settings-view__service-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
}

.settings-view__service-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #ffffff;
}

.settings-view__item-desc {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.4);
}

.settings-view__status-text {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.35);
}

/* Switch Toggle Component */
.settings-view__switch {
  position: relative;
  display: inline-block;
  width: 38px;
  height: 22px;
}

.settings-view__switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.settings-view__slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.15);
  transition: .2s;
  border-radius: 20px;
}

.settings-view__slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .2s;
  border-radius: 50%;
}

input:checked + .settings-view__slider {
  background-color: #5865f2;
}

input:checked + .settings-view__slider:before {
  transform: translateX(16px);
}

.settings-view__slider--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* Toggle Banner inside Game Stats */
.settings-view__toggle-banner {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.settings-view__banner-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
}

.settings-view__banner-sub {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.4);
}

/* Time section */
.settings-view__time-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
}

.settings-view__field-label {
  font-size: 13.5px;
  font-weight: 600;
  color: #ffffff;
}

.settings-view__green-text {
  font-size: 12px;
  color: #22c55e;
  font-weight: 600;
  margin-top: 2px;
}

.settings-view__select-wrap--sm {
  width: 110px;
}

.settings-view__radio-group {
  display: flex;
  align-items: center;
  gap: 16px;
}

.settings-view__radio-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #ffffff;
  cursor: pointer;
}

.settings-view__radio-label input {
  accent-color: #5865f2;
}

/* Account Security */
.settings-view__security-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  color: #ffffff;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.settings-view__security-row:last-child {
  border-bottom: none;
}

.settings-view__email-text {
  font-size: 12px;
  color: #3b82f6;
  margin-top: 2px;
}

.settings-view__link-btn {
  background: transparent;
  border: none;
  color: #5865f2;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.settings-view__btn-delete {
  background: #ef4444;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 7px 16px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
}

.settings-view__btn-delete:hover {
  background: #dc2626;
}

/* ── TAB 3: NOTIFICATIONS ────────────────────────────── */
.settings-view__notif-header {
  margin-bottom: 4px;
}

.settings-view__notif-title {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.settings-view__notif-sub {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
}

.settings-view__card-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  padding-bottom: 12px;
}

.settings-view__header-icon-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.85);
}

.settings-view__card-title {
  font-size: 14.5px;
  font-weight: 700;
  color: #ffffff;
}

.settings-view__badge-pill {
  font-size: 11px;
  font-weight: 700;
  color: #5865f2;
}

.settings-view__badge-pill--muted {
  color: rgba(255, 255, 255, 0.35);
}

.settings-view__notif-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
}

.settings-view__notif-item-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 2px;
}

.settings-view__notif-item-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  line-height: 1.4;
  max-width: 580px;
}

.settings-view__discord-banner {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.settings-view__banner-banner-text {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.65);
}

.settings-view__btn-connect-discord {
  background: #5865f2;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 7px 16px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
}

.settings-view__btn-connect-discord:hover {
  background: #4752c4;
}

.settings-view__notif-footer-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.35);
  line-height: 1.4;
  margin-top: 4px;
}

/* ── Responsive ──────────────────────────────────────── */
@media (max-width: 480px) {
  .settings-view__subnav {
    gap: 16px;
    overflow-x: auto;
  }

  .settings-view__form-row--2col {
    grid-template-columns: 1fr;
  }

  .settings-view__avatar {
    width: 96px;
    height: 96px;
    font-size: 44px;
  }

  .settings-view__section-card {
    padding: 16px;
  }

  .settings-view__row-item,
  .settings-view__toggle-banner,
  .settings-view__time-row,
  .settings-view__security-row,
  .settings-view__discord-banner,
  .settings-view__notif-item {
    flex-wrap: wrap;
    gap: 10px;
  }

  .settings-view__select-wrap--sm {
    width: 100%;
  }

  .settings-view__input,
  .settings-view__select,
  .settings-view__textarea {
    font-size: 16px;
  }
}
</style>
