import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

export interface TeammateCard {
  id: number
  name: string
  region: string
  role: string
  game: string
  rank: string
  rankColor: string
  stars: number
  rating: number
  winRate: string
  avatarInitial: string
  avatarColor: string
}

export interface Invitation {
  id: number
  name: string
  message: string
  tags: { label: string; color: string; bgColor: string }[]
  timeAgo: string
  avatarInitial: string
  avatarColor: string
}

export interface ActivityItem {
  id: number
  icon: string
  iconColor: string
  iconBgColor: string
  text: string
  time: string
}

export interface ChartDataPoint {
  time: string
  online: number
  inGame: number
}

export interface StatsCardData {
  id: number
  icon: string
  iconBgColor: string
  value: string
  valueColor: string
  label: string
  trendDirection: 'up' | 'down'
  trendText: string
  showBadge?: boolean
}

export interface SentTeamInvite {
  id: string
  recipientId: number | string
  recipientName: string
  game: string
  roleNeeded: string
  gameMode: string
  message: string
  micRequired: boolean
  sentAt: string
  status: 'Pending' | 'Accepted' | 'Declined'
}

export interface ReceivedGameRequest {
  id: number
  senderId: number | string
  senderName: string
  avatarInitial: string
  avatarColor: string
  game: string
  rank: string
  rankColor: string
  region: string
  roleNeeded: string
  gameMode: string
  message: string
  micRequired: boolean
  winRate: string
  reputation: number
  sentAgo: string
  status: 'pending' | 'accepted' | 'declined'
}

export interface UserListing {
  game: string
  platform: string
  description: string
  micRequired: boolean
  rank: string
  gameMode: string
  skill: string
  date: string
  time: string
  isLive: boolean
  createdAtAgo: string
}

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    // Navigation tabs - Home set active by default
    navTabs: [
      { label: 'Home', active: true },
      { label: 'Discover', active: false },
      { label: 'Chats', active: false },
      { label: 'Settings', active: false },
      { label: 'My profile', active: false },
    ],

    // Active listing created by user
    userListing: {
      game: 'Apex Legends',
      platform: 'Xbox',
      description: 'need a game partner',
      micRequired: true,
      rank: 'Platinum',
      gameMode: 'Ranked',
      skill: 'Gold',
      date: '08 Aug',
      time: '23:56',
      isLive: true,
      createdAtAgo: '6 minutes ago',
    } as UserListing | null,

    userName: 'StormRider',
    welcomeDate: 'AUGUST 2026',
    welcomeSubtitle: 'Valorant · Diamond II · NA · 3 pending invitations',
    loading: false,

    // Received game requests (Card Type 1)
    receivedInvitations: [
      {
        id: 101,
        senderId: 12,
        senderName: 'NightOwl_77',
        avatarInitial: 'N',
        avatarColor: '#7c3aed',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#06b6d4',
        region: 'NA',
        roleNeeded: 'Controller',
        gameMode: 'Ranked Competitive 5v5',
        message: 'Looking for a 5th for Diamond rank push tonight! Need someone who can hold site.',
        micRequired: true,
        winRate: '61%',
        reputation: 91,
        sentAgo: '2m ago',
        status: 'pending',
      },
      {
        id: 102,
        senderId: 14,
        senderName: 'QuantumFrag',
        avatarInitial: 'Q',
        avatarColor: '#ef4444',
        game: 'Call of Duty',
        rank: 'Master',
        rankColor: '#a855f7',
        region: 'AS',
        roleNeeded: 'Sniper',
        gameMode: 'Warzone Ranked Squads',
        message: 'Master rank lobby needing a dedicated long-range sniper. Must be on Discord.',
        micRequired: true,
        winRate: '62%',
        reputation: 95,
        sentAgo: '15m ago',
        status: 'pending',
      },
      {
        id: 103,
        senderId: 15,
        senderName: 'ZenithAce',
        avatarInitial: 'Z',
        avatarColor: '#10b981',
        game: 'Valorant',
        rank: 'Immortal',
        rankColor: '#f43f5e',
        region: 'NA',
        roleNeeded: 'Initiator',
        gameMode: 'Immortal Scrims',
        message: 'High Immortal lobby scrim. Need Sova or Breach main for fast site executes.',
        micRequired: true,
        winRate: '66%',
        reputation: 94,
        sentAgo: '45m ago',
        status: 'pending',
      },
    ] as ReceivedGameRequest[],

    // Sent team invitations tracking (Card Type 2 outgoing)
    sentInvitations: [
      {
        id: '901',
        recipientId: 5,
        recipientName: 'BlazeThorn',
        game: 'Mobile Legends',
        roleNeeded: 'Jungler',
        gameMode: 'Mythic Ranked',
        message: 'Hey Blaze, looking for a Mythic Jungler to push rank with us!',
        micRequired: false,
        sentAt: '10m ago',
        status: 'Pending',
      },
    ] as SentTeamInvite[],
    invitedPlayerIds: [] as (number | string)[],
    toastMessage: '',

    // Stats cards
    statsCards: [
      {
        id: 1,
        icon: '👥',
        iconBgColor: 'rgba(124, 58, 237, 0.15)',
        value: '12,847',
        valueColor: '#a78bfa',
        label: 'Players Online Now',
        trendDirection: 'up' as const,
        trendText: '+843 from yesterday',
      },
      {
        id: 2,
        icon: '⚠️',
        iconBgColor: 'rgba(234, 179, 8, 0.15)',
        value: '3',
        valueColor: '#fbbf24',
        label: 'Pending Invitations',
        trendDirection: 'down' as const,
        trendText: 'Awaiting your response',
        showBadge: true,
      },
      {
        id: 3,
        icon: '⭐',
        iconBgColor: 'rgba(16, 185, 129, 0.15)',
        value: '91',
        valueColor: '#34d399',
        label: 'Reputation Score',
        trendDirection: 'up' as const,
        trendText: '+2 this week',
      },
      {
        id: 4,
        icon: '📉',
        iconBgColor: 'rgba(239, 68, 68, 0.15)',
        value: '54.2%',
        valueColor: '#f87171',
        label: 'Win Rate (30d)',
        trendDirection: 'down' as const,
        trendText: '-1.8% vs last month',
      },
    ] as StatsCardData[],

    // Platform Activity chart data
    chartData: [
      { time: '00:00', online: 4200, inGame: 2800 },
      { time: '01:00', online: 3800, inGame: 2400 },
      { time: '02:00', online: 3200, inGame: 2000 },
      { time: '03:00', online: 2800, inGame: 1600 },
      { time: '04:00', online: 4800, inGame: 3000 },
      { time: '05:00', online: 5200, inGame: 3400 },
      { time: '06:00', online: 6800, inGame: 4200 },
      { time: '07:00', online: 7200, inGame: 4800 },
      { time: '08:00', online: 9800, inGame: 5600 },
      { time: '09:00', online: 10200, inGame: 6200 },
      { time: '10:00', online: 12400, inGame: 5800 },
      { time: '11:00', online: 11800, inGame: 5400 },
      { time: '12:00', online: 10600, inGame: 5000 },
      { time: '13:00', online: 9200, inGame: 4600 },
      { time: '14:00', online: 8600, inGame: 4200 },
      { time: '15:00', online: 7800, inGame: 3800 },
      { time: '16:00', online: 7200, inGame: 3600 },
      { time: '17:00', online: 6800, inGame: 3400 },
      { time: '18:00', online: 6200, inGame: 3200 },
      { time: '19:00', online: 5800, inGame: 3000 },
      { time: '20:00', online: 5400, inGame: 2800 },
      { time: '21:00', online: 5200, inGame: 2600 },
      { time: '22:00', online: 4800, inGame: 2400 },
    ] as ChartDataPoint[],

    // Active Lobby State for Game Match Launch Room
    activeLobby: null as {
      id: number | string
      game: string
      gameMode: string
      region: string
      partyCode?: string
      senderName: string
      senderRank: string
      senderRole: string
      senderAvatarColor?: string
      senderAvatarInitial?: string
      myRank?: string
      myRole?: string
    } | null,

    // Recommended & Searchable Matchmaker Teammates
    teammates: [
      {
        id: 1,
        name: 'ZenithAce',
        region: 'NA',
        role: 'Sentinel',
        game: 'Valorant',
        rank: 'Immortal',
        rankColor: '#ef4444',
        stars: 5,
        rating: 94,
        winRate: '66%',
        avatarInitial: 'Z',
        avatarColor: '#06b6d4',
        status: 'Online',
        statusColor: '#10b981',
        kd: '1.42',
        language: 'English',
        platforms: ['PC'],
        bio: 'High Immortal Sentinel main. Looking for disciplined squad for fast site executes and scrims.'
      },
      {
        id: 2,
        name: 'NightOwl_77',
        region: 'NA',
        role: 'Controller',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#06b6d4',
        stars: 5,
        rating: 91,
        winRate: '61%',
        avatarInitial: 'N',
        avatarColor: '#7c3aed',
        status: 'In Lobby',
        statusColor: '#3b82f6',
        kd: '1.28',
        language: 'English',
        platforms: ['PC'],
        bio: 'Omen/Viper main pushing for Master rank tonight. Need solid teammates who communicate.'
      },
      {
        id: 3,
        name: 'CipherEdge',
        region: 'NA',
        role: 'Initiator',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#06b6d4',
        stars: 4,
        rating: 88,
        winRate: '58%',
        avatarInitial: 'C',
        avatarColor: '#10b981',
        status: 'Online',
        statusColor: '#10b981',
        kd: '1.18',
        language: 'English',
        platforms: ['PC'],
        bio: 'Sova & Fade lineup expert. Clear comms and positive attitude always.'
      },
      {
        id: 4,
        name: 'QuantumFrag',
        region: 'AS',
        role: 'Sniper',
        game: 'Call of Duty',
        rank: 'Master',
        rankColor: '#a855f7',
        stars: 5,
        rating: 95,
        winRate: '62%',
        avatarInitial: 'Q',
        avatarColor: '#ef4444',
        status: 'Online',
        statusColor: '#10b981',
        kd: '2.10',
        language: 'Filipino',
        platforms: ['PC', 'PlayStation'],
        bio: 'Warzone Master Sniper. Looking for aggressive squads for Ranked Resurgence.'
      },
      {
        id: 5,
        name: 'ValkyrieVibe',
        region: 'EU',
        role: 'Duelist',
        game: 'Valorant',
        rank: 'Platinum',
        rankColor: '#10b981',
        stars: 4,
        rating: 86,
        winRate: '55%',
        avatarInitial: 'V',
        avatarColor: '#ec4899',
        status: 'Online',
        statusColor: '#10b981',
        kd: '1.35',
        language: 'English',
        platforms: ['PC'],
        bio: 'Jett & Reyna entry main. Need good smokes and flashes for Diamond push!'
      },
      {
        id: 6,
        name: 'BlazeThorn',
        region: 'AS',
        role: 'Jungler',
        game: 'Mobile Legends',
        rank: 'Gold',
        rankColor: '#eab308',
        stars: 4,
        rating: 89,
        winRate: '64%',
        avatarInitial: 'B',
        avatarColor: '#f97316',
        status: 'Online',
        statusColor: '#10b981',
        kd: '3.40',
        language: 'English',
        platforms: ['Mobile'],
        bio: 'Mythic push Mobile Legends hyper carry. Fast rotation and objective control.'
      },
      {
        id: 7,
        name: 'ShadowStrike_X',
        region: 'NA',
        role: 'Duelist',
        game: 'Valorant',
        rank: 'Immortal',
        rankColor: '#ef4444',
        stars: 5,
        rating: 96,
        winRate: '68%',
        avatarInitial: 'S',
        avatarColor: '#8b5cf6',
        status: 'Online',
        statusColor: '#10b981',
        kd: '1.58',
        language: 'English',
        platforms: ['PC'],
        bio: 'Aggressive Raze & Yoru main. Top 500 leaderboard player looking for duo.'
      },
      {
        id: 8,
        name: 'AegisGuard',
        region: 'EU',
        role: 'Sentinel',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#06b6d4',
        stars: 5,
        rating: 90,
        winRate: '59%',
        avatarInitial: 'A',
        avatarColor: '#3b82f6',
        status: 'In Lobby',
        statusColor: '#3b82f6',
        kd: '1.22',
        language: 'French',
        platforms: ['PC'],
        bio: 'Cypher setup specialist with 1000+ hours. Strategic site holds & camera lineups.'
      },
      {
        id: 9,
        name: 'PulseRider_99',
        region: 'NA',
        role: 'Assault',
        game: 'Call of Duty',
        rank: 'Platinum',
        rankColor: '#10b981',
        stars: 4,
        rating: 85,
        winRate: '54%',
        avatarInitial: 'P',
        avatarColor: '#10b981',
        status: 'Online',
        statusColor: '#10b981',
        kd: '1.45',
        language: 'Spanish',
        platforms: ['Xbox', 'PC'],
        bio: 'Hardpoint AR slayer. Looking for competitive squad for MW3 ranked play.'
      },
    ] as TeammateCard[],

    // Pending Invitations
    invitations: [
      {
        id: 1,
        name: 'NightOwl_77',
        message: 'Looking for a 5th for ranked. Need someone who can hold site.',
        tags: [
          { label: 'Valorant', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.15)' },
          { label: 'Diamond', color: '#a855f7', bgColor: 'rgba(168, 85, 247, 0.15)' },
          { label: 'NA', color: 'rgba(255,255,255,0.6)', bgColor: 'rgba(255,255,255,0.08)' },
        ],
        timeAgo: '2m ago',
        avatarInitial: 'N',
        avatarColor: '#6366f1',
      },
    ] as Invitation[],

    // Recent Activity
    recentActivity: [
      {
        id: 1,
        icon: '🏆',
        iconColor: '#eab308',
        iconBgColor: 'rgba(234, 179, 8, 0.12)',
        text: "Won a ranked match with CipherEdge's squad",
        time: '1h ago',
      },
    ] as ActivityItem[],

    // Recommended feed posts matching design screenshot
    recommendedPosts: [
      {
        id: 'post-1',
        badgeText: 'Recommended post',
        game: 'Apex Legends',
        platform: 'PC',
        userName: 'dimm332',
        userAvatarInitial: 'D',
        userAvatarColor: '#3b82f6',
        userSubtext: '🎙️ RU',
        message: 'Не играл в апекс с 14 сезона, собираюсь вернуться в игру.\nИщу тимейтов для фана и рейтинга, скилл не важен возраст тоже.',
        tags: [
          { label: 'Experienced', icon: '🎮' },
          { label: 'Competitive', icon: '🏅' },
          { label: 'Casual fun', icon: '🍕' },
          { label: 'Skill improvement', icon: '🏋️' },
          { label: 'Friendship', icon: '✌️' },
        ],
        scheduleDate: '16 Aug, 15:00',
        duration: '4h',
        spotsFilled: '2/3',
        sentTimeAgo: '6 days ago',
        commentCount: 3,
        isLive: false,
      },
      {
        id: 'post-2',
        badgeText: 'Recommended post',
        game: 'Apex Legends',
        platform: 'PC',
        isLive: true,
        userName: 'Azryrissa 🇹🇷',
        userAvatarInitial: 'A',
        userAvatarColor: '#f97316',
        userSubtext: '25 years · ♀ Female · 🎙️ EN, TR',
        message: 'Idiots in the rank match That\'s why I\'m looking for solid staff',
        tags: [
          { label: 'Experienced', icon: '🎮' },
          { label: 'Competitive', icon: '🏅' },
          { label: 'Casual fun', icon: '🍕' },
          { label: 'Friendship', icon: '✌️' },
          { label: 'Helpful hero', icon: '⚔️' },
          { label: 'BR', icon: '🎯' },
        ],
        scheduleDate: 'Today, 15:22',
        duration: '35:12 left',
        spotsFilled: '1/2',
        sentTimeAgo: '5 hours ago',
        commentCount: 3,
      },
      {
        id: 'post-3',
        badgeText: 'Recommended post',
        game: 'Apex Legends',
        platform: 'Playstation',
        liveTimer: '2:42:33',
        userName: 'ryn_air',
        userAvatarInitial: 'R',
        userAvatarColor: '#ec4899',
        userSubtext: '🎙️ EN, NL',
        message: 'looking for some one to play with chill and funny',
        tags: [
          { label: 'Experienced', icon: '🎮' },
          { label: 'Competitive', icon: '🏅' },
          { label: 'Casual fun', icon: '🍕' },
          { label: 'Friendship', icon: '✌️' },
          { label: 'Action seeker', icon: '💀' },
          { label: 'BR', icon: '🎯' },
        ],
        scheduleDate: 'Today, 21:30',
        duration: '4h',
        spotsFilled: '1/2',
        sentTimeAgo: '12 hours ago',
      },
    ],
  }),

  actions: {
    simulateIncomingRequest(customData?: Partial<ReceivedGameRequest>) {
      const newId = Date.now()
      const names = ['Krypton_99', 'ValkyrieQueen', 'GhostRider', 'CyberSamurai']
      const randomName = names[Math.floor(Math.random() * names.length)]

      const newReq: ReceivedGameRequest = {
        id: newId,
        senderId: newId,
        senderName: customData?.senderName || randomName,
        avatarInitial: (customData?.senderName || randomName).charAt(0).toUpperCase(),
        avatarColor: customData?.avatarColor || '#6366f1',
        game: customData?.game || 'Apex Legends',
        rank: customData?.rank || 'Platinum',
        rankColor: '#3b82f6',
        region: customData?.region || 'NA',
        roleNeeded: customData?.roleNeeded || 'Flex',
        gameMode: customData?.gameMode || 'Ranked BR',
        message: customData?.message || 'Hey! Saw your listing on QueueUp, let\'s team up for ranked matches right now!',
        micRequired: true,
        winRate: '64%',
        reputation: 92,
        sentAgo: 'Just now',
        status: 'pending',
      }

      this.receivedInvitations.unshift(newReq)
      this.toastMessage = `📩 New invitation received from ${newReq.senderName}!`
      setTimeout(() => { this.toastMessage = '' }, 4000)
    },
    setUserListing(listing: Partial<UserListing>) {
      this.userListing = {
        game: listing.game || 'Apex Legends',
        platform: listing.platform || 'Xbox',
        description: listing.description || 'need a game partner',
        micRequired: listing.micRequired !== undefined ? listing.micRequired : true,
        rank: listing.rank || 'Platinum',
        gameMode: listing.gameMode || 'Ranked',
        skill: listing.skill || 'Gold',
        date: listing.date || '08 Aug',
        time: listing.time || '23:56',
        isLive: true,
        createdAtAgo: 'Just now',
      }
    },
    setActiveTab(label: string) {
      const target = label.trim().toLowerCase()
      this.navTabs.forEach((tab) => {
        tab.active = tab.label.toLowerCase() === target
      })
    },

    async fetchDashboard() {
      if (!import.meta.client) return
      const authStore = useAuthStore()

      if (authStore.token) {
        try {
          this.loading = true
          const data = await $fetch<any>('http://localhost:8000/api/dashboard', {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          })

          if (data) {
            if (data.welcomeDate) this.welcomeDate = data.welcomeDate
            if (data.statsCards) this.statsCards = data.statsCards
            if (data.chartData) this.chartData = data.chartData
            if (data.recentActivity) this.recentActivity = data.recentActivity
          }
        } catch (err) {
          console.error('Failed to fetch dashboard data', err)
        } finally {
          this.loading = false
        }
      }

      await this.fetchPublicProfiles()
    },

    async fetchPublicProfiles(game?: string) {
      if (!import.meta.client) return
      const authStore = useAuthStore()

      if (authStore.token) {
        try {
          const query = game && game !== 'All Games' ? `?game=${encodeURIComponent(game)}` : ''
          const profiles = await $fetch<any[]>(`http://localhost:8000/api/profiles/public${query}`, {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          })

          if (Array.isArray(profiles) && profiles.length > 0) {
            this.teammates = profiles.map((p) => ({
              id: p.id,
              name: p.gamer_tag || p.user?.username || 'Player',
              region: p.region || 'NA',
              role: p.primary_role || 'Flex',
              game: p.primary_game || 'Valorant',
              rank: p.rank || 'Unranked',
              rankColor: p.rank_color || '#a855f7',
              stars: 5,
              rating: p.reputation_score || 90,
              winRate: p.win_rate || '50%',
              avatarInitial: (p.gamer_tag || p.user?.username || 'P').charAt(0).toUpperCase(),
              avatarColor: p.avatar_color || '#7c3aed',
            }))
          }
        } catch (err) {
          console.error('Failed to fetch public profiles', err)
        }
      }
    },

    async sendTeamInvite(invite: {
      recipientId: number | string
      recipientName: string
      game: string
      roleNeeded: string
      gameMode: string
      message: string
      micRequired: boolean
    }) {
      if (!import.meta.client) return
      const authStore = useAuthStore()

      if (!authStore.token) {
        console.error('Not authenticated')
        return
      }

      try {
        const response = await $fetch<any>('http://localhost:8000/api/invitations', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${authStore.token}`,
          },
          body: {
            recipientId: invite.recipientId,
            game: invite.game,
            roleNeeded: invite.roleNeeded,
            gameMode: invite.gameMode,
            message: invite.message,
            micRequired: invite.micRequired,
          },
        })

        const newInvite: SentTeamInvite = {
          id: response.invitation.id.toString(),
          ...invite,
          sentAt: 'Just now',
          status: 'Pending',
        }

        this.sentInvitations.unshift(newInvite)
        if (!this.invitedPlayerIds.includes(invite.recipientId)) {
          this.invitedPlayerIds.push(invite.recipientId)
        }

        // Add to recent activity list
        const newActivity: ActivityItem = {
          id: Date.now(),
          icon: '✉️',
          iconColor: '#10b981',
          iconBgColor: 'rgba(16, 185, 129, 0.15)',
          text: `Sent team invitation to ${invite.recipientName} (${invite.game} - ${invite.roleNeeded})`,
          time: 'Just now',
        }
        this.recentActivity.unshift(newActivity)

        // Set toast message
        this.toastMessage = `Team invitation sent to ${invite.recipientName}!`
        setTimeout(() => {
          this.toastMessage = ''
        }, 4000)
      } catch (err) {
        console.error('Failed to send team invite', err)
        this.toastMessage = 'Failed to send invitation. Please try again.'
        setTimeout(() => {
          this.toastMessage = ''
        }, 4000)
      }
    },

    async fetchInvitations() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (authStore.token) {
        try {
          const data = await $fetch<any>('http://localhost:8000/api/invitations', {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          })
          if (data) {
            if (Array.isArray(data.received) && data.received.length > 0) {
              this.receivedInvitations = data.received.map((inv: any) => {
                const s = inv.sender || {}
                const p = s.profile || {}
                return {
                  id: inv.id,
                  senderId: inv.sender_id,
                  senderName: p.gamer_tag || s.username || 'Player',
                  avatarInitial: (p.gamer_tag || s.username || 'P').charAt(0).toUpperCase(),
                  avatarColor: p.avatar_color || '#7c3aed',
                  game: inv.game || p.primary_game || 'Valorant',
                  rank: p.rank || 'Diamond',
                  rankColor: p.rank_color || '#06b6d4',
                  region: p.region || 'NA',
                  roleNeeded: inv.role_needed || 'Flex',
                  gameMode: inv.game_mode || 'Ranked Competitive',
                  message: inv.message || 'Game request based on ranking.',
                  micRequired: !!inv.mic_required,
                  winRate: p.win_rate || '58%',
                  reputation: p.reputation_score || 90,
                  sentAgo: 'Recently',
                  status: inv.status || 'pending',
                }
              })
            }
            if (Array.isArray(data.sent) && data.sent.length > 0) {
              this.sentInvitations = data.sent.map((inv: any) => {
                const r = inv.recipient || {}
                const p = r.profile || {}
                return {
                  id: inv.id.toString(),
                  recipientId: inv.recipient_id,
                  recipientName: p.gamer_tag || r.username || 'Player',
                  game: inv.game || 'Valorant',
                  roleNeeded: inv.role_needed || 'Flex',
                  gameMode: inv.game_mode || 'Ranked',
                  message: inv.message || '',
                  micRequired: !!inv.mic_required,
                  sentAt: 'Recently',
                  status: inv.status === 'accepted' ? 'Accepted' : inv.status === 'declined' ? 'Declined' : 'Pending',
                }
              })
            }
          }
        } catch (err) {
          console.error('Failed to fetch invitations:', err)
        }
      }
    },

    async updateInvitationStatus(id: number, status: 'accepted' | 'declined') {
      if (!import.meta.client) return
      const item = this.receivedInvitations.find((i) => i.id === id)
      if (item) {
        item.status = status
      }

      const authStore = useAuthStore()
      if (authStore.token) {
        try {
          await $fetch(`http://localhost:8000/api/invitations/${id}`, {
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
            body: { status },
          })
        } catch (err) {
          console.error('Failed to update invitation status:', err)
        }
      }

      if (status === 'accepted') {
        this.toastMessage = `Game request accepted! You joined ${item?.senderName || 'player'}'s squad.`
        this.recentActivity.unshift({
          id: Date.now(),
          icon: '🎮',
          iconColor: '#10b981',
          iconBgColor: 'rgba(16, 185, 129, 0.15)',
          text: `Accepted game request from ${item?.senderName || 'player'} (${item?.rank || ''} ${item?.game || ''})`,
          time: 'Just now',
        })

        if (item) {
          this.openLobby({
            id: item.id,
            game: item.game,
            gameMode: item.gameMode,
            region: item.region,
            senderName: item.senderName,
            rank: item.rank,
            roleNeeded: item.roleNeeded,
            avatarColor: item.avatarColor,
            avatarInitial: item.avatarInitial,
          })
        }
      } else {
        this.toastMessage = `Game request declined.`
      }

      setTimeout(() => {
        this.toastMessage = ''
      }, 4000)
    },

    openLobby(inv: any) {
      this.activeLobby = {
        id: inv.id,
        game: inv.game || 'Valorant',
        gameMode: inv.gameMode || inv.game_mode || 'Ranked Competitive 5v5',
        region: inv.region || 'NA',
        partyCode: `#QUEUE-${Math.floor(1000 + Math.random() * 9000)}`,
        senderName: inv.senderName || inv.name || 'NightOwl_77',
        senderRank: inv.rank || inv.senderRank || 'Diamond I',
        senderRole: inv.roleNeeded || inv.role || 'Controller',
        senderAvatarColor: inv.avatarColor || '#ef4444',
        senderAvatarInitial: inv.avatarInitial || 'N',
        myRank: 'Diamond II',
        myRole: 'Flex Leader'
      }
    },

    closeLobby() {
      this.activeLobby = null
    },

    async cancelInvitation(id: string | number) {
      this.sentInvitations = this.sentInvitations.filter((i) => i.id !== id.toString() && i.id !== id)

      const authStore = useAuthStore()
      if (authStore.token) {
        try {
          await $fetch(`http://localhost:8000/api/invitations/${id}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          })
        } catch (err) {
          console.error('Failed to cancel invitation:', err)
        }
      }

      this.toastMessage = 'Invitation canceled.'
      setTimeout(() => {
        this.toastMessage = ''
      }, 3000)
    },

    // Maps a Laravel MatchRequest (with user.profile + members.profile loaded)
    // into the shape the dashboard feed/session-details UI expects.
    mapApiMatchToPost(m: any) {
      const authStore = useAuthStore()
      const u = m.user || {}
      const p = u.profile || {}
      const rawMembers = Array.isArray(m.members) ? m.members : []
      const members = rawMembers.map((mem: any) => {
        const mp = mem.profile || {}
        return {
          userId: mem.id,
          name: mp.gamer_tag || mem.username || 'Gamer',
          initial: (mp.gamer_tag || mem.username || 'G').charAt(0).toUpperCase(),
          color: mp.avatar_color || '#7c3aed',
          isHost: !!mem.pivot?.is_host,
        }
      })
      const myId = authStore.user?.id
      const joinedByMe = myId != null && members.some((mm: any) => String(mm.userId) === String(myId))
      const maxPlayers = m.max_players || 3

      return {
        id: `api-${m.id}`,
        apiId: m.id,
        badgeText: 'Live LFG post',
        game: m.game || 'Apex Legends',
        platform: p.platform || 'PC',
        userName: p.gamer_tag || u.username || 'Gamer',
        userAvatarInitial: (p.gamer_tag || u.username || 'G').charAt(0).toUpperCase(),
        userAvatarColor: p.avatar_color || '#7c3aed',
        userSubtext: `${p.rank || 'Platinum'} · ${m.region || 'NA'}`,
        message: m.message || `Looking for ${m.role_needed} in ${m.game_mode}`,
        tags: [
          { label: m.role_needed || 'Flex', icon: '⚔️' },
          { label: m.game_mode || 'Ranked', icon: '🎯' },
          { label: m.mic_required ? 'Mic On' : 'No Mic', icon: '🎙️' },
        ],
        scheduleDate: 'Today',
        duration: '3h',
        maxPlayers,
        spotsFilled: `${members.length}/${maxPlayers}`,
        members,
        joinedByMe,
        sentTimeAgo: 'Just now',
        commentCount: 0,
        isLive: m.status === 'open',
        discordInviteUrl: m.discord_invite_url || null,
      }
    },

    async fetchLfgPosts() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      try {
        const headers: Record<string, string> = {}
        if (authStore.token) headers.Authorization = `Bearer ${authStore.token}`

        const matches = await $fetch<any[]>('http://localhost:8000/api/matches', { headers })
        if (Array.isArray(matches) && matches.length > 0) {
          const apiPosts = matches.map((m) => this.mapApiMatchToPost(m))

          // Merge API posts into recommendedPosts — update in place if we
          // already have this post, otherwise add it to the top of the feed.
          apiPosts.forEach((apiP: any) => {
            const idx = this.recommendedPosts.findIndex((existing: any) => existing.id === apiP.id)
            if (idx === -1) {
              this.recommendedPosts.unshift(apiP)
            } else {
              Object.assign(this.recommendedPosts[idx], apiP)
            }
          })
        }
      } catch (err) {
        console.error('Failed to fetch LFG posts from backend:', err)
      }
    },

    async addLfgPost(post: {
      game: string
      gameMode: string
      roleNeeded: string
      message: string
      micRequired: boolean
      region: string
    }) {
      const authStore = useAuthStore()
      const profile = authStore.user

      const localPost = {
        id: `post-${Date.now()}`,
        badgeText: 'Your post',
        game: post.game,
        platform: 'PC',
        userName: profile?.username || 'You',
        userAvatarInitial: (profile?.username || 'Y').charAt(0).toUpperCase(),
        userAvatarColor: profile?.avatarColor || '#6366f1',
        userSubtext: '🎙️ EN',
        message: post.message,
        tags: [
          { label: post.roleNeeded, icon: '⚔️' },
          { label: post.gameMode, icon: '🎯' },
          { label: post.micRequired ? 'Mic On' : 'No Mic', icon: '🎙️' },
        ],
        scheduleDate: 'Today',
        duration: '4h',
        spotsFilled: '1/3',
        sentTimeAgo: 'Just now',
        commentCount: 0,
        isLive: true,
      }

      this.recommendedPosts.unshift(localPost)

      if (authStore.token) {
        try {
          const res = await $fetch<any>('http://localhost:8000/api/matches', {
            method: 'POST',
            headers: { Authorization: `Bearer ${authStore.token}` },
            body: {
              game: post.game,
              game_mode: post.gameMode,
              role_needed: post.roleNeeded,
              message: post.message,
              mic_required: post.micRequired,
              region: post.region,
            },
          })
          if (res?.match) {
            // Merge the real backend record (apiId, members, discord invite, …)
            // onto the optimistic local post, keeping its original local id.
            const { id, ...apiFields } = this.mapApiMatchToPost(res.match)
            Object.assign(localPost, apiFields)
          }
        } catch (e) {
          console.error('Backend post creation note:', e)
        }
      }

      this.toastMessage = '✨ LFG Post published successfully!'
      setTimeout(() => { this.toastMessage = '' }, 4000)
    },

    async joinLfgPost(postId: string | number): Promise<{ success: boolean; discordInviteUrl?: string | null }> {
      const authStore = useAuthStore()
      const p: any = this.recommendedPosts.find((item: any) => item.id === postId)

      if (!p?.apiId || !authStore.token) {
        this.toastMessage = '⚠️ You need to be signed in to join a squad.'
        setTimeout(() => { this.toastMessage = '' }, 4000)
        return { success: false }
      }

      try {
        const res = await $fetch<any>(`http://localhost:8000/api/matches/${p.apiId}/join`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${authStore.token}` },
        })

        if (res?.match) {
          Object.assign(p, this.mapApiMatchToPost(res.match))
        }

        this.toastMessage = `🎮 Joined ${p.userName}'s squad!`
        setTimeout(() => { this.toastMessage = '' }, 4000)

        return { success: true, discordInviteUrl: p.discordInviteUrl }
      } catch (err: any) {
        const message = err?.response?._data?.message || err?.data?.message || 'Could not join this squad.'
        this.toastMessage = `⚠️ ${message}`
        setTimeout(() => { this.toastMessage = '' }, 4000)
        return { success: false }
      }
    },

    async leaveLfgPost(postId: string | number): Promise<{ success: boolean }> {
      const authStore = useAuthStore()
      const p: any = this.recommendedPosts.find((item: any) => item.id === postId)

      if (!p?.apiId || !authStore.token) return { success: false }

      try {
        const res = await $fetch<any>(`http://localhost:8000/api/matches/${p.apiId}/leave`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authStore.token}` },
        })

        if (res?.match) {
          Object.assign(p, this.mapApiMatchToPost(res.match))
        }

        this.toastMessage = 'You left the squad.'
        setTimeout(() => { this.toastMessage = '' }, 4000)
        return { success: true }
      } catch (err: any) {
        const message = err?.response?._data?.message || err?.data?.message || 'Could not leave this squad.'
        this.toastMessage = `⚠️ ${message}`
        setTimeout(() => { this.toastMessage = '' }, 4000)
        return { success: false }
      }
    },

    addPostComment(postId: string | number) {
      const p = this.recommendedPosts.find((item) => item.id === postId)
      if (p) {
        p.commentCount = (p.commentCount || 0) + 1
      }
    },
  },
})
