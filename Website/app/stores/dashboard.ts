import { defineStore } from 'pinia'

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

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    // Navigation tabs
    navTabs: [
      { label: 'Dashboard', active: true },
      { label: 'Find Teammates', active: false },
      { label: 'Custom Matches', active: false },
      { label: 'Team Lobby', active: false },
    ],

    userName: 'StormRider',
    welcomeDate: 'JULY 12, 2026 · 17:05 UTC',
    welcomeSubtitle: 'Valorant · Diamond II · NA · 3 pending invitations',

    // Sent team invitations tracking
    sentInvitations: [] as SentTeamInvite[],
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

    // Recommended Teammates
    teammates: [
      {
        id: 1,
        name: 'NightOwl_77',
        region: 'NA',
        role: 'Controller',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#a855f7',
        stars: 5,
        rating: 91,
        winRate: '61%',
        avatarInitial: 'N',
        avatarColor: '#7c3aed',
      },
      {
        id: 2,
        name: 'CipherEdge',
        region: 'NA',
        role: 'Initiator',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#a855f7',
        stars: 4,
        rating: 88,
        winRate: '58%',
        avatarInitial: 'C',
        avatarColor: '#10b981',
      },
      {
        id: 3,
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
      },
      {
        id: 4,
        name: 'VoidRunner',
        region: 'NA',
        role: 'Duelist',
        game: 'Valorant',
        rank: 'Diamond',
        rankColor: '#a855f7',
        stars: 4,
        rating: 78,
        winRate: '53%',
        avatarInitial: 'V',
        avatarColor: '#ef4444',
      },
      {
        id: 5,
        name: 'TacticalHex',
        region: 'NA',
        role: 'Flex',
        game: 'Valorant',
        rank: 'Platinum',
        rankColor: '#06b6d4',
        stars: 4,
        rating: 85,
        winRate: '57%',
        avatarInitial: 'T',
        avatarColor: '#10b981',
      },
      {
        id: 6,
        name: 'PulseStrike',
        region: 'NA',
        role: 'Controller',
        game: 'Valorant',
        rank: 'Master',
        rankColor: '#f97316',
        stars: 5,
        rating: 82,
        winRate: '55%',
        avatarInitial: 'P',
        avatarColor: '#a855f7',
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
      {
        id: 2,
        name: 'IronBlade_X',
        message: 'Forming a squad for TPP ranked. 3 slots open.',
        tags: [
          { label: 'PUBG', color: '#f97316', bgColor: 'rgba(249, 115, 22, 0.15)' },
          { label: 'Platinum', color: '#06b6d4', bgColor: 'rgba(6, 182, 212, 0.15)' },
          { label: 'AS', color: 'rgba(255,255,255,0.6)', bgColor: 'rgba(255,255,255,0.08)' },
        ],
        timeAgo: '14m ago',
        avatarInitial: 'I',
        avatarColor: '#f97316',
      },
      {
        id: 3,
        name: 'VortexPrime',
        message: 'Warzone trio, need a sniper. Good comms required.',
        tags: [
          { label: 'Call of Duty', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.15)' },
          { label: 'Master', color: '#eab308', bgColor: 'rgba(234, 179, 8, 0.15)' },
          { label: 'EU', color: 'rgba(255,255,255,0.6)', bgColor: 'rgba(255,255,255,0.08)' },
        ],
        timeAgo: '31m ago',
        avatarInitial: 'V',
        avatarColor: '#10b981',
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
      {
        id: 2,
        icon: '✉️',
        iconColor: '#6366f1',
        iconBgColor: 'rgba(99, 102, 241, 0.12)',
        text: 'NightOwl_77 sent you a squad invitation',
        time: '2h ago',
      },
      {
        id: 3,
        icon: '⭐',
        iconColor: '#eab308',
        iconBgColor: 'rgba(234, 179, 8, 0.12)',
        text: 'ZenithAce rated you 5 stars after the match',
        time: '3h ago',
      },
      {
        id: 4,
        icon: '⚔️',
        iconColor: '#a855f7',
        iconBgColor: 'rgba(168, 85, 247, 0.12)',
        text: 'Team "Apex Predators" challenged your squad',
        time: '5h ago',
      },
      {
        id: 5,
        icon: '📈',
        iconColor: '#10b981',
        iconBgColor: 'rgba(16, 185, 129, 0.12)',
        text: 'Your reputation score increased to 91',
        time: '6h ago',
      },
      {
        id: 6,
        icon: '🎮',
        iconColor: '#f97316',
        iconBgColor: 'rgba(249, 115, 22, 0.12)',
        text: 'Completed 3 ranked wins with VoidRunner',
        time: '12h ago',
      },
    ] as ActivityItem[],
  }),

  actions: {
    setActiveTab(label: string) {
      this.navTabs.forEach((tab) => {
        tab.active = tab.label === label
      })
    },

    sendTeamInvite(invite: {
      recipientId: number | string
      recipientName: string
      game: string
      roleNeeded: string
      gameMode: string
      message: string
      micRequired: boolean
    }) {
      const newInvite: SentTeamInvite = {
        id: Date.now().toString(),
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
    },
  },
})

