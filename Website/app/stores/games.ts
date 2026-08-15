import { defineStore } from 'pinia'

// Static marketing copy for the landing page's games section. The game list
// itself now comes from the live catalog (useGames composable / GET /games)
// instead of being hardcoded here — see GamesSection.vue.
export const useGamesStore = defineStore('games', () => {
  const sectionLabel = ref('SUPPORTED GAMES')
  const sectionTitle = ref('Every game. One platform.')
  const sectionSubtitle = ref(
    'More titles coming soon. Each game has its own rank system, role filters, and active player community.'
  )

  const comingSoon = ref({
    emoji: '🎮',
    label: 'More games coming soon',
    sublabel: 'Vote for your favorite title',
  })

  return {
    sectionLabel,
    sectionTitle,
    sectionSubtitle,
    comingSoon,
  }
})
