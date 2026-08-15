import { defineStore } from 'pinia'

interface PlatformStats {
  registered_players: number
  matches_formed: number
  supported_games: number
  avg_match_time_seconds: number | null
}

// Formats a raw count into the compact style the stats strip uses
// ("84K+" / "1.2M+"), falling back to the plain number below 1,000.
// Exported since the hero section's mini-stats reuse the same real numbers.
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M+`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K+`
  return `${n}`
}

export function formatDuration(seconds: number | null): string {
  if (seconds === null) return '—'
  if (seconds < 60) return `${seconds}s`
  if (seconds < 3600) return `${Math.round(seconds / 60)}m`
  return `${Math.round(seconds / 3600)}h`
}

// Real platform numbers (GET /stats) — replaces what used to be hardcoded
// marketing figures (84K+ players, 320K+ matches, a fixed "7 games", a
// made-up "<60s" average match time).
export const useStatsStore = defineStore('stats', () => {
  const raw = ref<PlatformStats | null>(null)
  const loading = ref(true)

  const stats = computed(() => {
    if (!raw.value) return []
    return [
      { id: 1, value: formatCount(raw.value.registered_players), label: 'Registered Players', colorClass: 'stat-purple' },
      { id: 2, value: formatCount(raw.value.matches_formed), label: 'Matches Formed', colorClass: 'stat-cyan' },
      { id: 3, value: `${raw.value.supported_games}`, label: 'Supported Games', colorClass: 'stat-green' },
      { id: 4, value: formatDuration(raw.value.avg_match_time_seconds), label: 'Avg. Match Time', colorClass: 'stat-orange' },
    ]
  })

  async function fetchStats() {
    loading.value = true
    try {
      raw.value = await useApi<PlatformStats>('/stats')
    } catch {
      raw.value = null
    } finally {
      loading.value = false
    }
  }

  return { stats, loading, fetchStats }
})
