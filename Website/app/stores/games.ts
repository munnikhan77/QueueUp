import { defineStore } from 'pinia'

export const useGamesStore = defineStore('games', () => {
  const sectionLabel = ref('SUPPORTED GAMES')
  const sectionTitle = ref('7 games. One platform.')
  const sectionSubtitle = ref(
    'More titles coming soon. Each game has its own rank system, role filters, and active player community.'
  )

  const games = ref([
    {
      id: 1,
      emoji: '🎯',
      name: 'Valorant',
      genre: 'Tactical FPS',
      online: 16248,
      onlineColorClass: 'online-red',
      featured: true,
    },
    {
      id: 2,
      emoji: '🪖',
      name: 'PUBG',
      genre: 'Battle Royale',
      online: 14092,
      onlineColorClass: 'online-green',
      featured: true,
    },
    {
      id: 3,
      emoji: '💥',
      name: 'Call of Duty',
      genre: 'FPS · Battle Royale',
      online: 12671,
      onlineColorClass: 'online-cyan',
      featured: true,
    },
    {
      id: 4,
      emoji: '⚔️',
      name: 'League of Legends',
      genre: 'MOBA',
      online: 11340,
      onlineColorClass: 'online-yellow',
      featured: true,
    },
    {
      id: 5,
      emoji: '🏆',
      name: 'Mobile Legends',
      genre: 'MOBA · Mobile',
      online: 9876,
      onlineColorClass: 'online-purple',
      featured: false,
    },
    {
      id: 6,
      emoji: '👑',
      name: 'Clash Royale',
      genre: 'Strategy · Mobile',
      online: 8234,
      onlineColorClass: 'online-yellow',
      featured: false,
    },
    {
      id: 7,
      emoji: '⚽',
      name: 'eFootball',
      genre: 'Sports · Simulation',
      online: 6698,
      onlineColorClass: 'online-green',
      featured: false,
    },
  ])

  const comingSoon = ref({
    emoji: '🎮',
    label: 'More games coming soon',
    sublabel: 'Vote for your favorite title',
  })

  return {
    sectionLabel,
    sectionTitle,
    sectionSubtitle,
    games,
    comingSoon,
  }
})
