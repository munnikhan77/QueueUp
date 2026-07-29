import { defineStore } from 'pinia'

export const useStatsStore = defineStore('stats', () => {
  const stats = ref([
    {
      id: 1,
      value: '84K+',
      label: 'Registered Players',
      colorClass: 'stat-purple',
    },
    {
      id: 2,
      value: '320K+',
      label: 'Matches Formed',
      colorClass: 'stat-cyan',
    },
    {
      id: 3,
      value: '7',
      label: 'Supported Games',
      colorClass: 'stat-green',
    },
    {
      id: 4,
      value: '<60s',
      label: 'Avg. Match Time',
      colorClass: 'stat-orange',
    },
  ])

  return { stats }
})
