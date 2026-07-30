<template>
  <div style="padding: 24px; max-width: 1400px; margin: 0 auto; min-height: calc(100vh - 56px);">
    <!-- Header -->
    <div style="margin-bottom: 24px;">
      <h1 style="font-size: 24px; font-weight: 700; color: white; margin-bottom: 4px;">Find Teammates</h1>
      <p style="font-size: 13px; color: rgba(255, 255, 255, 0.5);">12 players match your filters · Updated just now</p>
    </div>

    <!-- Search & Sort Row -->
    <div style="display: flex; gap: 16px; margin-bottom: 32px;">
      <div style="flex: 1; position: relative;">
        <svg style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: rgba(255, 255, 255, 0.4);" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input v-model="searchQuery" type="text" placeholder="Search by username, game, or role..." style="width: 100%; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 12px 16px 12px 42px; color: white; font-size: 14px; outline: none;" />
      </div>
      <div style="display: flex; align-items: center; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 0 16px;">
        <span style="font-size: 13px; color: rgba(255, 255, 255, 0.5); margin-right: 8px;">Sort:</span>
        <select style="background: transparent; border: none; color: white; font-size: 13px; outline: none; cursor: pointer; appearance: none; padding-right: 16px;">
          <option style="background: #111118">Reputation</option>
          <option style="background: #111118">Rank</option>
        </select>
      </div>
    </div>

    <!-- Main Content -->
    <div style="display: grid; grid-template-columns: 280px 1fr; gap: 24px;">
      <!-- Sidebar Filters -->
      <div style="background: rgba(17, 17, 24, 0.8); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 16px; padding: 24px;">
        <h3 style="font-size: 15px; font-weight: 600; color: white; margin-bottom: 24px;">Filters</h3>
        
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12" y2="20"></line></svg>
            <span style="font-size: 13px; font-weight: 500; color: white;">Online Only</span>
          </div>
          <div @click="onlineOnly = !onlineOnly" style="width: 32px; height: 18px; background: rgba(255,255,255,0.1); border-radius: 10px; position: relative; cursor: pointer; transition: background 0.2s;" :style="onlineOnly ? 'background: #10b981;' : ''">
            <div style="width: 14px; height: 14px; background: white; border-radius: 50%; position: absolute; top: 2px; transition: left 0.2s;" :style="onlineOnly ? 'left: 16px;' : 'left: 2px;'"></div>
          </div>
        </div>

        <FilterDropdown label="GAME" :options="['All Games', 'Valorant', 'Call of Duty', 'Mobile Legends', 'PUBG', 'League of Legends']" v-model="gameFilter" />
        <FilterDropdown label="RANK" :options="['All Ranks', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Immortal']" v-model="rankFilter" />
        <FilterDropdown label="REGION" :options="['All Regions', 'NA', 'EU', 'AS']" v-model="regionFilter" />
        <FilterDropdown label="ROLE" :options="['All Roles', 'Initiator', 'Duelist', 'Controller', 'Sentinel', 'Sniper', 'Assault', 'Jungler', 'Flex', 'Jungle']" v-model="roleFilter" />
        <FilterDropdown label="LANGUAGE" :options="['Any Language', 'English', 'Filipino', 'Spanish', 'French']" v-model="languageFilter" />
        <FilterDropdown label="PLATFORM" :options="['All Platforms', 'PC', 'PlayStation', 'Xbox', 'Mobile']" v-model="platformFilter" />
      </div>

      <!-- Teammates Grid -->
      <div v-if="filteredTeammates.length > 0" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-content: start;">
        <div v-for="mate in filteredTeammates" :key="mate.id" style="background: rgba(17, 17, 24, 0.8); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 16px;">
          <!-- Top Row: Avatar & Status -->
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div style="width: 42px; height: 42px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: white;" :style="{ background: mate.avatarColor }">{{ mate.avatarInitial }}</div>
            <div style="text-align: right;">
              <h4 style="font-size: 14px; font-weight: 600; color: white; margin-bottom: 4px;">{{ mate.name }}</h4>
              <div style="display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 11px; font-weight: 500;" :style="{ color: mate.statusColor }">
                <span style="width: 6px; height: 6px; border-radius: 50%;" :style="{ background: mate.statusColor }"></span>
                {{ mate.status }}
              </div>
            </div>
          </div>

          <!-- Tags: Game & Rank -->
          <div style="display: flex; gap: 6px;">
            <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px; color: #10b981; background: rgba(16, 185, 129, 0.15);" v-if="mate.game === 'Call of Duty'">Call of Duty</span>
            <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px; color: #ef4444; background: rgba(239, 68, 68, 0.15);" v-else-if="mate.game === 'Valorant'">Valorant</span>
            <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px; color: #a855f7; background: rgba(168, 85, 247, 0.15);" v-else-if="mate.game === 'Mobile Legends'">Mobile Legends</span>
            <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px; color: #f97316; background: rgba(249, 115, 22, 0.15);" v-else-if="mate.game === 'PUBG'">PUBG</span>
            <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px; color: #eab308; background: rgba(234, 179, 8, 0.15);" v-else>League of Legends</span>

            <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px;" :style="{ color: mate.rankColor, background: mate.rankColor + '22' }">{{ mate.rank }}</span>
          </div>

          <!-- Stats Grid -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 12px;">
            <div>
              <p style="color: rgba(255,255,255,0.4); margin-bottom: 2px; font-size: 10px; text-transform: uppercase;">Role</p>
              <p style="color: white; font-weight: 500;">{{ mate.role }}</p>
            </div>
            <div>
              <p style="color: rgba(255,255,255,0.4); margin-bottom: 2px; font-size: 10px; text-transform: uppercase;">Region</p>
              <p style="color: white; font-weight: 500;">{{ mate.region }}</p>
            </div>
            <div>
              <p style="color: rgba(255,255,255,0.4); margin-bottom: 2px; font-size: 10px; text-transform: uppercase;">Language</p>
              <p style="color: white; font-weight: 500;">{{ mate.language }}</p>
            </div>
            <div>
              <p style="color: rgba(255,255,255,0.4); margin-bottom: 2px; font-size: 10px; text-transform: uppercase;">Win Rate</p>
              <p style="color: white; font-weight: 500;">{{ mate.winRate }}</p>
            </div>
          </div>

          <!-- Platforms -->
          <div style="display: flex; gap: 6px;">
            <span v-for="p in mate.platforms" :key="p" style="font-size: 10px; color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px; display: flex; align-items: center; gap: 4px;">
              <svg v-if="p === 'PC'" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
              <svg v-else-if="p === 'PlayStation'" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2" ry="2"></rect><path d="M12 12h.01"></path></svg>
              <svg v-else-if="p === 'Xbox'" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              <svg v-else-if="p === 'Mobile'" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
              {{ p }}
            </span>
          </div>

          <!-- Bio -->
          <p style="font-size: 12px; color: rgba(255,255,255,0.6); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin: 4px 0;">
            {{ mate.bio }}
          </p>

          <!-- Bottom: Stars & K/D -->
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 16px; margin-top: auto;">
            <div style="display: flex; align-items: center; gap: 2px;">
              <span v-for="n in 5" :key="n" style="font-size: 12px;" :style="{ color: n <= mate.stars ? '#eab308' : 'rgba(255,255,255,0.15)' }">★</span>
              <span style="font-size: 11px; color: rgba(255,255,255,0.5); margin-left: 6px;">{{ mate.rating }}</span>
            </div>
            <span style="font-size: 11px; color: rgba(255,255,255,0.5);">K/D <span style="color: white; font-weight: 500; margin-left: 2px;">{{ mate.kd }}</span></span>
          </div>

          <!-- Actions -->
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button style="flex: 1; background: linear-gradient(135deg, #7c3aed, #6366f1); border: none; border-radius: 8px; padding: 10px; color: white; font-size: 13px; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
              Invite
            </button>
            <button style="width: 38px; height: 38px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.4); cursor: pointer;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg>
            </button>
            <button style="width: 38px; height: 38px; background: rgba(239, 68, 68, 0.04); border: 1px solid rgba(239, 68, 68, 0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #ef4444; cursor: pointer;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
            </button>
          </div>
        </div>
      </div>
      <div v-else style="display: flex; align-items: center; justify-content: center; padding: 40px; color: rgba(255,255,255,0.5);">
        No teammates match your selected filters.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import FilterDropdown from './FilterDropdown.vue'

const searchQuery = ref('')
const onlineOnly = ref(false)
const gameFilter = ref('All Games')
const rankFilter = ref('All Ranks')
const regionFilter = ref('All Regions')
const roleFilter = ref('All Roles')
const languageFilter = ref('Any Language')
const platformFilter = ref('All Platforms')

const teammates = [
  {
    id: 1,
    name: 'QuantumFrag',
    status: 'In Game',
    statusColor: '#06b6d4',
    game: 'Call of Duty',
    rank: 'Master',
    rankColor: '#a855f7',
    role: 'Sniper',
    region: 'AS',
    language: 'English',
    winRate: '62%',
    platforms: ['PC', 'PlayStation'],
    bio: 'Warzone/MW3 master rank. Consistent performance, always on comms.',
    stars: 4,
    rating: 95,
    kd: '2.1',
    avatarInitial: 'Q',
    avatarColor: '#ef4444'
  },
  {
    id: 2,
    name: 'ZenithAce',
    status: 'In Game',
    statusColor: '#06b6d4',
    game: 'Valorant',
    rank: 'Immortal',
    rankColor: '#d1d5db',
    role: 'Sentinel',
    region: 'NA',
    language: 'English',
    winRate: '66%',
    platforms: ['PC'],
    bio: 'Immortal 2 Cypher/Killjoy. Highly communicative, hate toxicity.',
    stars: 5,
    rating: 94,
    kd: '1.67',
    avatarInitial: 'Z',
    avatarColor: '#10b981'
  },
  {
    id: 3,
    name: 'VortexPrime',
    status: 'Online',
    statusColor: '#10b981',
    game: 'Call of Duty',
    rank: 'Diamond',
    rankColor: '#06b6d4',
    role: 'Assault',
    region: 'EU',
    language: 'English',
    winRate: '59%',
    platforms: ['PC', 'Xbox'],
    bio: 'MW3 ranked diamond. Aggressive playstyle, solid IGL.',
    stars: 4,
    rating: 92,
    kd: '1.85',
    avatarInitial: 'V',
    avatarColor: '#6366f1'
  },
  {
    id: 4,
    name: 'NightOwl_77',
    status: 'Online',
    statusColor: '#10b981',
    game: 'Valorant',
    rank: 'Diamond',
    rankColor: '#06b6d4',
    role: 'Controller',
    region: 'NA',
    language: 'English',
    winRate: '61%',
    platforms: ['PC'],
    bio: 'Diamond main, love playing Omen and Viper. Looking for consistent...',
    stars: 4,
    rating: 91,
    kd: '1.42',
    avatarInitial: 'N',
    avatarColor: '#3b82f6'
  },
  {
    id: 5,
    name: 'BlazeThorn',
    status: 'Online',
    statusColor: '#10b981',
    game: 'Mobile Legends',
    rank: 'Master',
    rankColor: '#a855f7',
    role: 'Jungler',
    region: 'AS',
    language: 'Filipino',
    winRate: '57%',
    platforms: ['Mobile'],
    bio: 'Mythic-border jungler. Objective-focused, always rotating.',
    stars: 4,
    rating: 89,
    kd: '4.1',
    avatarInitial: 'B',
    avatarColor: '#10b981'
  },
  {
    id: 6,
    name: 'C1pherEdge',
    status: 'Online',
    statusColor: '#10b981',
    game: 'Valorant',
    rank: 'Diamond',
    rankColor: '#06b6d4',
    role: 'Initiator',
    region: 'NA',
    language: 'English',
    winRate: '58%',
    platforms: ['PC'],
    bio: 'Sova/Breach main. Callouts and comms are my priority.',
    stars: 4,
    rating: 88,
    kd: '1.31',
    avatarInitial: 'C',
    avatarColor: '#0ea5e9'
  },
  {
    id: 7,
    name: 'ShadowByte',
    status: 'Online',
    statusColor: '#10b981',
    game: 'PUBG',
    rank: 'Platinum',
    rankColor: '#06b6d4',
    role: 'Assault',
    region: 'EU',
    language: 'English',
    winRate: '49%',
    platforms: ['PC', 'Mobile'],
    bio: 'TPP ranked grinder. Good callouts, calm under pressure.',
    stars: 4,
    rating: 87,
    kd: '3.2',
    avatarInitial: 'S',
    avatarColor: '#eab308'
  },
  {
    id: 8,
    name: 'TacticalHex',
    status: 'Online',
    statusColor: '#10b981',
    game: 'League of Legends',
    rank: 'Platinum',
    rankColor: '#06b6d4',
    role: 'Jungle',
    region: 'NA',
    language: 'English',
    winRate: '55%',
    platforms: ['PC'],
    bio: 'Vi/Hecarim main. Early pressure and dragon control.',
    stars: 4,
    rating: 85,
    kd: '2.4',
    avatarInitial: 'T',
    avatarColor: '#a855f7'
  }
]

const filteredTeammates = computed(() => {
  return teammates.filter(mate => {
    // Online Only Filter
    if (onlineOnly.value && mate.status === 'Idle') return false

    // Dropdown Filters
    if (gameFilter.value !== 'All Games' && mate.game !== gameFilter.value) return false
    if (rankFilter.value !== 'All Ranks' && mate.rank !== rankFilter.value) return false
    if (regionFilter.value !== 'All Regions' && mate.region !== regionFilter.value) return false
    if (roleFilter.value !== 'All Roles' && mate.role !== roleFilter.value) return false
    if (languageFilter.value !== 'Any Language' && mate.language !== languageFilter.value) return false
    if (platformFilter.value !== 'All Platforms' && !mate.platforms.includes(platformFilter.value)) return false

    // Search Query (Username, Game, Role)
    if (searchQuery.value.trim() !== '') {
      const q = searchQuery.value.toLowerCase()
      if (
        !mate.name.toLowerCase().includes(q) &&
        !mate.game.toLowerCase().includes(q) &&
        !mate.role.toLowerCase().includes(q)
      ) {
        return false
      }
    }

    return true
  })
})
</script>
