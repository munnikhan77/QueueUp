import { defineStore } from 'pinia'

export const useFeaturesStore = defineStore('features', () => {
  const sectionLabel = ref('FEATURES')
  const sectionTitle = ref('Built for serious players')
  const sectionSubtitle = ref(
    'Every feature designed around one goal: getting you into a compatible, coordinated squad faster.'
  )

  const features = ref([
    {
      id: 1,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
      iconColorClass: 'feature-icon-purple',
      title: 'Deep Filter System',
      description:
        'Filter by game, rank tier, region, role, language, and platform simultaneously. Find exactly the teammate you need.',
      wide: true,
    },
    {
      id: 2,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      iconColorClass: 'feature-icon-indigo',
      title: 'Discord Integration',
      description:
        'Join your squad\'s Discord server directly from the team lobby. Future: auto private voice channels.',
      wide: false,
    },
    {
      id: 3,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
      iconColorClass: 'feature-icon-yellow',
      title: 'Rank-Verified Matching',
      description:
        'Rank badges verified per game. No smurfs, no boosted accounts cluttering your search results.',
      wide: false,
    },
    {
      id: 4,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      iconColorClass: 'feature-icon-orange',
      title: 'Reputation System',
      description:
        'Rate your teammates after each session. Build a reputation score that signals your reliability to future squadmates.',
      wide: false,
    },
    {
      id: 5,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      iconColorClass: 'feature-icon-cyan',
      title: 'Custom Match Requests',
      description:
        'Post a custom match request with rank requirements and challenge other teams directly. No waiting in public queues.',
      wide: false,
    },
    {
      id: 6,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      iconColorClass: 'feature-icon-green',
      title: 'Multi-Region Support',
      description:
        'NA, EU, AS, OCE, ME, SA, and more. Filter by your region to avoid high-ping teammates.',
      wide: false,
    },
    {
      id: 7,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      iconColorClass: 'feature-icon-red',
      title: 'Report & Moderation',
      description:
        'Report toxic players. Our admin team reviews reports within 24 hours. Keep the community clean.',
      wide: false,
    },
    {
      id: 8,
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="23" y1="11" x2="23" y2="17"/><line x1="20" y1="14" x2="26" y2="14"/></svg>`,
      iconColorClass: 'feature-icon-purple',
      title: 'Multi-Game Profiles',
      description:
        'Maintain separate rank and role profiles for each game you play. Switch contexts instantly.',
      wide: true,
    },
  ])

  return {
    sectionLabel,
    sectionTitle,
    sectionSubtitle,
    features,
  }
})
