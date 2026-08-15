// Admin API service — connects to Laravel backend
const BASE = 'http://localhost:8000/api'

function getToken() {
  return localStorage.getItem('queueup_admin_token')
}

function headers() {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  }
}

async function request(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(),
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw data
  return data
}

export const api = {
  // Auth
  login: (email, password) =>
    request('POST', '/auth/login', { email, password }),

  // Stats
  stats: () => request('GET', '/admin/stats'),

  // Users
  getUsers: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/admin/users${q ? '?' + q : ''}`)
  },
  getUser: (id) => request('GET', `/admin/users/${id}`),
  updateUser: (id, data) => request('PUT', `/admin/users/${id}`, data),
  deleteUser: (id) => request('DELETE', `/admin/users/${id}`),
  banUser: (id) => request('POST', `/admin/users/${id}/ban`),
  unbanUser: (id) => request('POST', `/admin/users/${id}/unban`),
  makeAdmin: (id) => request('POST', `/admin/users/${id}/make-admin`),

  // Player Profiles
  getProfiles: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/admin/profiles${q ? '?' + q : ''}`)
  },
  deleteProfile: (id) => request('DELETE', `/admin/profiles/${id}`),

  // Match Requests
  getMatchRequests: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/admin/match-requests${q ? '?' + q : ''}`)
  },
  updateMatchRequest: (id, data) => request('PUT', `/admin/match-requests/${id}`, data),
  deleteMatchRequest: (id) => request('DELETE', `/admin/match-requests/${id}`),

  // Games
  getGames: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/admin/games${q ? '?' + q : ''}`)
  },
  createGame: (data) => request('POST', '/admin/games', data),
  updateGame: (id, data) => request('PUT', `/admin/games/${id}`, data),
  deleteGame: (id) => request('DELETE', `/admin/games/${id}`),

  // Public Squad Lobbies
  getLobbies: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/admin/lobbies${q ? '?' + q : ''}`)
  },
  deleteLobby: (id) => request('DELETE', `/admin/lobbies/${id}`),

  // Team Invitations
  getInvitations: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/admin/invitations${q ? '?' + q : ''}`)
  },

  // Terms of Use
  getTerms: () => request('GET', '/admin/terms'),
  saveTerms: (data) => request('POST', '/admin/terms', data),
}
