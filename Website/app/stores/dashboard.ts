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

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    // Navigation tabs - Find Teammates set active by default
    navTabs: [
      { label: 'Find Teammates', active: true },
      { label: 'Dashboard', active: false },
      { label: 'Custom Matches', active: false },
      { label: 'Team Lobby', active: false },
    ],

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
  }),

  actions: {
    setActiveTab(label: string) {
      this.navTabs.forEach((tab) => {
        tab.active = tab.label === label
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
  },
})
