import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

export interface PlayerProfile {
  gamerTag: string
  title: string
  bio: string
  primaryGame: string
  secondaryGame: string
  region: string
  rank: string
  rankColor: string
  primaryRole: string
  secondaryRole: string
  playstyleTags: string[]
  micRequired: boolean
  availableHours: string
  discordTag: string
  riotId: string
  steamId: string
  avatarColor: string
  bannerGradient: string
  reputationScore: number
  winRate: string
  status: 'Online' | 'Looking for Squad' | 'In Game' | 'Offline'
}

export const GAME_OPTIONS = [
  'Valorant',
  'Counter-Strike 2',
  'League of Legends',
  'Apex Legends',
  'Overwatch 2',
  'Dota 2',
  'PUBG: Battlegrounds',
  'Rocket League',
]

export const REGION_OPTIONS = [
  'North America (NA)',
  'Europe West (EUW)',
  'Europe East (EUNE)',
  'Asia Pacific (APAC)',
  'Korea (KR)',
  'Latin America (LATAM)',
  'Oceania (OCE)',
  'Brazil (BR)',
]

export const RANK_OPTIONS: Record<string, { rank: string; color: string }[]> = {
  Valorant: [
    { rank: 'Iron', color: '#9ca3af' },
    { rank: 'Bronze', color: '#b45309' },
    { rank: 'Silver', color: '#94a3b8' },
    { rank: 'Gold', color: '#eab308' },
    { rank: 'Platinum', color: '#06b6d4' },
    { rank: 'Diamond', color: '#a855f7' },
    { rank: 'Ascendant', color: '#10b981' },
    { rank: 'Immortal', color: '#ef4444' },
    { rank: 'Radiant', color: '#f59e0b' },
  ],
  'Counter-Strike 2': [
    { rank: 'Silver I - Master', color: '#94a3b8' },
    { rank: 'Gold Nova', color: '#eab308' },
    { rank: 'Master Guardian', color: '#06b6d4' },
    { rank: 'Distinguished MG', color: '#3b82f6' },
    { rank: 'Legendary Eagle', color: '#a855f7' },
    { rank: 'Supreme Master', color: '#ef4444' },
    { rank: 'Global Elite', color: '#f59e0b' },
  ],
  'League of Legends': [
    { rank: 'Iron / Bronze', color: '#b45309' },
    { rank: 'Silver / Gold', color: '#eab308' },
    { rank: 'Platinum / Emerald', color: '#10b981' },
    { rank: 'Diamond', color: '#a855f7' },
    { rank: 'Master', color: '#ec4899' },
    { rank: 'Grandmaster / Challenger', color: '#f59e0b' },
  ],
  'Apex Legends': [
    { rank: 'Bronze / Silver', color: '#94a3b8' },
    { rank: 'Gold / Platinum', color: '#06b6d4' },
    { rank: 'Diamond', color: '#a855f7' },
    { rank: 'Master', color: '#ec4899' },
    { rank: 'Apex Predator', color: '#ef4444' },
  ],
  Default: [
    { rank: 'Beginner', color: '#94a3b8' },
    { rank: 'Intermediate', color: '#06b6d4' },
    { rank: 'Advanced', color: '#a855f7' },
    { rank: 'Competitive', color: '#10b981' },
    { rank: 'Pro / Elite', color: '#f59e0b' },
  ],
}

export const ROLE_OPTIONS = [
  'Duelist',
  'Controller',
  'Initiator',
  'Sentinel',
  'IGL (In-Game Leader)',
  'Entry Fragger',
  'AWPer / Sniper',
  'Support / Anchor',
  'Flex',
  'Roamer',
]

export const PLAYSTYLE_TAGS = [
  'Mic Required',
  'Chill & Friendly',
  'Tryhard / Ranked',
  'Night Owl',
  'Weekend Warrior',
  'Good Comms',
  'Shotcaller',
  'Clutch Player',
  'Team First',
  'Strategy Minded',
  'No Tilt Zone',
  'Tournament Ready',
]

export const BANNER_PRESETS = [
  { name: 'Purple Nebula', gradient: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 50%, #06b6d4 100%)' },
  { name: 'Cyber Neon', gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #06b6d4 100%)' },
  { name: 'Emerald Pulse', gradient: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #06b6d4 100%)' },
  { name: 'Crimson Flare', gradient: 'linear-gradient(135deg, #dc2626 0%, #f97316 50%, #eab308 100%)' },
  { name: 'Gold Legend', gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #8b5cf6 100%)' },
]

export const useProfileStore = defineStore('profile', {
  state: () => ({
    profile: {
      gamerTag: 'StormRider#7741',
      title: 'Competitive FPS Strategist & Controller Main',
      bio: 'Diamond II Controller looking for a consistent ranked 5-stack with solid comms and positive vibes. Always call outs, zero tilt.',
      primaryGame: 'Valorant',
      secondaryGame: 'Counter-Strike 2',
      region: 'North America (NA)',
      rank: 'Diamond',
      rankColor: '#a855f7',
      primaryRole: 'Controller',
      secondaryRole: 'Initiator',
      playstyleTags: ['Mic Required', 'Tryhard / Ranked', 'Good Comms', 'Shotcaller', 'No Tilt Zone'],
      micRequired: true,
      availableHours: 'Evenings & Weekends (6 PM - 12 AM EST)',
      discordTag: 'StormRider#0001',
      riotId: 'StormRider#NA1',
      steamId: 'steamcommunity.com/id/stormrider',
      avatarColor: '#7c3aed',
      bannerGradient: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 50%, #06b6d4 100%)',
      reputationScore: 91,
      winRate: '58.4%',
      status: 'Looking for Squad' as const,
    } as PlayerProfile,
    isSaved: false,
    isExistingProfile: false,
    loading: false,
    saveSuccessMessage: '',
  }),

  actions: {
    async init() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      authStore.init()

      // Set fallback username if logged in
      if (authStore.user?.username) {
        this.profile.gamerTag = `${authStore.user.username}#${Math.floor(1000 + Math.random() * 9000)}`
        if (authStore.user.avatarColor) {
          this.profile.avatarColor = authStore.user.avatarColor
        }
      }

      // Try fetching profile from Laravel backend API
      if (authStore.token) {
        try {
          this.loading = true
          const response = await $fetch<{ user: any; profile: any }>('http://localhost:8000/api/profile', {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          })

          if (response.profile) {
            const p = response.profile
            this.profile = {
              gamerTag: p.gamer_tag || this.profile.gamerTag,
              title: p.title || '',
              bio: p.bio || '',
              primaryGame: p.primary_game || 'Valorant',
              secondaryGame: p.secondary_game || '',
              region: p.region || 'North America (NA)',
              rank: p.rank || 'Diamond',
              rankColor: p.rank_color || '#a855f7',
              primaryRole: p.primary_role || 'Controller',
              secondaryRole: p.secondary_role || 'Initiator',
              playstyleTags: p.playstyle_tags || [],
              micRequired: !!p.mic_required,
              availableHours: p.available_hours || '',
              discordTag: p.discord_tag || '',
              riotId: p.riot_id || '',
              steamId: p.steam_id || '',
              avatarColor: p.avatar_color || '#7c3aed',
              bannerGradient: p.banner_gradient || 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 50%, #06b6d4 100%)',
              reputationScore: p.reputation_score || 91,
              winRate: p.win_rate || '58.4%',
              status: p.status || 'Looking for Squad',
            }
            this.isSaved = true
            this.isExistingProfile = true
          }
        } catch {
          // Fallback to localStorage if offline/error
          const saved = localStorage.getItem('queueup_player_profile')
          if (saved) {
            try {
              this.profile = { ...this.profile, ...JSON.parse(saved) }
              this.isSaved = true
              this.isExistingProfile = true
            } catch {
              localStorage.removeItem('queueup_player_profile')
            }
          }
        } finally {
          this.loading = false
        }
      }
    },

    setProfileField<K extends keyof PlayerProfile>(key: K, value: PlayerProfile[K]) {
      this.profile[key] = value
    },

    togglePlaystyleTag(tag: string) {
      const idx = this.profile.playstyleTags.indexOf(tag)
      if (idx > -1) {
        this.profile.playstyleTags.splice(idx, 1)
      } else {
        if (this.profile.playstyleTags.length < 6) {
          this.profile.playstyleTags.push(tag)
        }
      }
    },

    async saveProfile() {
      const wasExisting = this.isExistingProfile
      const authStore = useAuthStore()
      authStore.init()

      // Save to localStorage
      if (import.meta.client) {
        localStorage.setItem('queueup_player_profile', JSON.stringify(this.profile))
      }

      // Sync with Backend API
      if (authStore.token) {
        try {
          this.loading = true
          await $fetch('http://localhost:8000/api/profile', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
            body: this.profile,
          })
        } catch (err) {
          console.error('Failed to sync profile with API', err)
        } finally {
          this.loading = false
        }
      }

      this.isSaved = true
      this.isExistingProfile = true
      this.saveSuccessMessage = wasExisting
        ? 'Player Profile successfully updated!'
        : 'Player Profile created successfully!'
      setTimeout(() => {
        this.saveSuccessMessage = ''
      }, 4000)
    },

    resetToDefault() {
      const authStore = useAuthStore()
      const username = authStore.user?.username || 'StormRider'
      this.profile = {
        gamerTag: `${username}#7741`,
        title: 'Competitive FPS Strategist & Controller Main',
        bio: 'Looking for a consistent ranked stack with solid comms and positive vibes. Always call outs, zero tilt.',
        primaryGame: 'Valorant',
        secondaryGame: 'Counter-Strike 2',
        region: 'North America (NA)',
        rank: 'Diamond',
        rankColor: '#a855f7',
        primaryRole: 'Controller',
        secondaryRole: 'Initiator',
        playstyleTags: ['Mic Required', 'Tryhard / Ranked', 'Good Comms', 'Shotcaller'],
        micRequired: true,
        availableHours: 'Evenings & Weekends (6 PM - 12 AM EST)',
        discordTag: `${username}#0001`,
        riotId: `${username}#NA1`,
        steamId: `steamcommunity.com/id/${username.toLowerCase()}`,
        avatarColor: authStore.user?.avatarColor || '#7c3aed',
        bannerGradient: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 50%, #06b6d4 100%)',
        reputationScore: 91,
        winRate: '58.4%',
        status: 'Looking for Squad',
      }
      if (import.meta.client) {
        localStorage.removeItem('queueup_player_profile')
      }
    },
  },
})
