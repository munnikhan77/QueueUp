export interface CatalogGame {
  id: number
  name: string
  slug: string
  icon: string
  genre: string | null
}

// Single source of truth for the games catalog — replaces what used to be
// 3 separate hardcoded lists (landing page, dashboard filter pills, create
// post modal). Cached per navigation via useAsyncData so all 3 consumers
// share one network call instead of each fetching independently.
export function useGames() {
  const { data, pending, error, refresh } = useAsyncData<CatalogGame[]>(
    'public-games',
    () => useApi<CatalogGame[]>('/games'),
    { default: () => [] }
  )

  return {
    games: data,
    loading: pending,
    error,
    refresh,
  }
}
