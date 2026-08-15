const routes = [
  // Login (with minimal layout for q-page)
  {
    path: '/login',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/LoginPage.vue') },
    ],
  },

  // Admin panel (with layout + auth guard)
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '',        component: () => import('@/pages/IndexPage.vue') },
      { path: 'activity',component: () => import('@/pages/ActivityPage.vue') },
      { path: 'users',   component: () => import('@/pages/UsersPage.vue') },
      { path: 'profiles',component: () => import('@/pages/ProfilesPage.vue') },
      { path: 'matches', component: () => import('@/pages/MatchesPage.vue') },
      { path: 'lobbies', component: () => import('@/pages/LobbiesPage.vue') },
      { path: 'games',   component: () => import('@/pages/GamesPage.vue') },
      { path: 'terms',   component: () => import('@/pages/TermsPage.vue') },
      { path: 'privacy', component: () => import('@/pages/PrivacyPage.vue') },
      { path: 'cookie-policy', component: () => import('@/pages/CookiePolicyPage.vue') },
      { path: 'contact', component: () => import('@/pages/ContactPage.vue') },
    ],
  },

  // 404
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes
