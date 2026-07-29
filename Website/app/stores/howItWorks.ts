import { defineStore } from 'pinia'

export const useHowItWorksStore = defineStore('howItWorks', () => {
  const sectionLabel = ref('HOW IT WORKS')
  const sectionTitle = ref('Queue up in three steps')
  const sectionSubtitle = ref(
    'From zero to squad in under 3 minutes. No complicated setup, no random matchmaking — just filtered, compatible teammates.'
  )

  const steps = ref([
    {
      id: 1,
      number: '01',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      iconBg: 'step-icon-purple',
      title: 'Create Your Player Profile',
      description:
        'Set up your gaming identity in 2 minutes. Select your games, rank per title, preferred roles, region, language, and platform. Your profile is your matchmaking passport.',
      accentClass: 'step-accent-purple',
    },
    {
      id: 2,
      number: '02',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
      iconBg: 'step-icon-cyan',
      title: 'Filter & Find Your Match',
      description:
        'Browse players filtered by exactly what matters — game, rank tier, region, role, platform, and language. See who\'s online right now and ready to queue.',
      accentClass: 'step-accent-cyan',
      descriptionHighlight: 'game, rank tier, region, role, platform, and language',
    },
    {
      id: 3,
      number: '03',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
      iconBg: 'step-icon-green',
      title: 'Squad Up & Dominate',
      description:
        'Send an invite, join a team lobby, connect via Discord, and queue together. Track your squad\'s reputation and climb the ranks as a coordinated team.',
      accentClass: 'step-accent-green',
    },
  ])

  return {
    sectionLabel,
    sectionTitle,
    sectionSubtitle,
    steps,
  }
})
