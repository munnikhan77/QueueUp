import { defineStore } from 'pinia'
import { formatCount, formatDuration } from './stats'

export const useHeroStore = defineStore('hero', () => {
  // Real counts (GET /stats) — replaces a hardcoded "12,847 online" figure
  // that used to wobble on a fake timer, and a hardcoded "84,000+" /
  // "under 60 seconds" pair in the mini-stats row below.
  const registeredPlayers = ref(0)
  const avgMatchTimeSeconds = ref<number | null>(null)
  const loaded = ref(false)

  const headline = ref(['Find Your Squad.', 'Queue Up.', 'Play Better.'])
  const subtitle = ref(
    'Stop playing with random teammates. QueueUp matches you with compatible players by rank, region, role, and playstyle — across PUBG, Valorant, LoL, CoD, and more.'
  )

  const badgeText = computed(() =>
    loaded.value ? `${formatCount(registeredPlayers.value)} players already queuing up` : 'Loading…'
  )

  const miniStats = computed(() => [
    { icon: 'people', label: loaded.value ? `${formatCount(registeredPlayers.value)} registered players` : '— registered players' },
    { icon: 'lightning', label: `Avg. match time: ${formatDuration(avgMatchTimeSeconds.value)}` },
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

  async function loadStats() {
    try {
      const stats = await useApi<{ registered_players: number; avg_match_time_seconds: number | null }>('/stats')
      registeredPlayers.value = stats.registered_players
      avgMatchTimeSeconds.value = stats.avg_match_time_seconds
      loaded.value = true
    } catch {
      // Leave the loading placeholders in place — no fabricated fallback numbers.
    }
  }

  return {
    badgeText,
    headline,
    subtitle,
    miniStats,
    featuredPlayers,
    loadStats,
  }
})
