import { defineStore } from 'pinia'

export const useHeroStore = defineStore('hero', () => {
  const playersOnline = ref(12847)
  const headline = ref(['Find Your Squad.', 'Queue Up.', 'Play Better.'])
  const subtitle = ref(
    'Stop playing with random teammates. QueueUp matches you with compatible players by rank, region, role, and playstyle — across PUBG, Valorant, LoL, CoD, and more.'
  )

  const miniStats = ref([
    { icon: 'people', label: '84,000+ registered players' },
    { icon: 'lightning', label: 'Match in under 60 seconds' },
    { icon: 'shield', label: 'Reputation-verified players' },
  ])

  const featuredPlayers = ref([
    {
      id: 1,
      initial: 'N',
      name: 'NightOwl_77',
      game: 'Valorant',
      rank: 'Diamond',
      tags: ['Ranked', 'Premium'],
      online: true,
      avatarColor: '#059669',
    },
    {
      id: 2,
      initial: 'S',
      name: 'ShadowByte',
      game: 'LoL',
      rank: 'Platinum',
      tags: ['Mid', 'Platinum'],
      online: true,
      avatarColor: '#2563EB',
    },
    {
      id: 3,
      initial: 'Q',
      name: 'QuantumFrag',
      game: 'PUBG',
      rank: 'Active',
      tags: ['Carry', 'Active'],
      online: true,
      avatarColor: '#D97706',
    },
  ])

  // Simulated live counter
  let interval: ReturnType<typeof setInterval> | null = null

  function startLiveCounter() {
    interval = setInterval(() => {
      const delta = Math.floor(Math.random() * 5) - 2
      playersOnline.value = Math.max(12800, playersOnline.value + delta)
    }, 3000)
  }

  function stopLiveCounter() {
    if (interval) clearInterval(interval)
  }

  return {
    playersOnline,
    headline,
    subtitle,
    miniStats,
    featuredPlayers,
    startLiveCounter,
    stopLiveCounter,
  }
})
