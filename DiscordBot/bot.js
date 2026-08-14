// QueueUp Discord Bot — creates a temporary voice channel when an LFG post is created
// and returns a valid invite link back to the Laravel backend.
//
// Setup:
//   1. npm install discord.js dotenv node-fetch
//   2. Create a .env file with the vars below
//   3. node bot.js

import 'dotenv/config'
import { Client, GatewayIntentBits, ChannelType, PermissionFlagsBits } from 'discord.js'

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
})

// ─── Environment variables ────────────────────────────────────────────────────
const DISCORD_TOKEN   = process.env.DISCORD_BOT_TOKEN        // Bot token from Discord Developer Portal
const GUILD_ID        = process.env.DISCORD_GUILD_ID          // Your Discord server ID
const CATEGORY_ID     = process.env.DISCORD_CATEGORY_ID       // Category where temp channels are created
const BACKEND_URL     = process.env.BACKEND_URL || 'http://localhost:8000'
const BOT_API_SECRET  = process.env.BOT_API_SECRET            // Shared secret for backend webhook auth

// ─── Active temp channels (channelId → matchRequestId) ───────────────────────
const tempChannels = new Map()

client.once('ready', () => {
  console.log(`[QueueUp Bot] Logged in as ${client.user.tag}`)
})

// ─── HTTP server to receive webhooks from Laravel ────────────────────────────
// Laravel calls POST /create-channel when a match request is created.
import http from 'http'

const server = http.createServer(async (req, res) => {
  // Only accept POST /create-channel
  if (req.method !== 'POST' || req.url !== '/create-channel') {
    res.writeHead(404).end()
    return
  }

  // Auth check
  const auth = req.headers['x-bot-secret']
  if (auth !== BOT_API_SECRET) {
    res.writeHead(401).end(JSON.stringify({ error: 'Unauthorized' }))
    return
  }

  // Parse body
  let body = ''
  req.on('data', chunk => { body += chunk })
  req.on('end', async () => {
    try {
      const { match_request_id, channel_name } = JSON.parse(body)

      const guild = await client.guilds.fetch(GUILD_ID)

      // ── Create the temporary voice channel ──────────────────────────────
      const channel = await guild.channels.create({
        name: channel_name || `LFG-${match_request_id}`,
        type: ChannelType.GuildVoice,
        parent: CATEGORY_ID || null,
        permissionOverwrites: [
          {
            id: guild.roles.everyone,
            allow: [PermissionFlagsBits.Connect, PermissionFlagsBits.Speak, PermissionFlagsBits.ViewChannel],
          },
        ],
      })

      // ── Create the invite ────────────────────────────────────────────────
      // KEY FIXES for invalid invites:
      //   • maxAge: 0  → invite never expires (use a number like 86400 for 24h instead)
      //   • maxUses: 0 → unlimited uses
      //   • unique: true → always generate a fresh code
      const invite = await channel.createInvite({
        maxAge:   86400,   // 24 hours — change to 0 for permanent (requires MANAGE_GUILD)
        maxUses:  10,      // up to 10 people can use this invite
        unique:   true,    // always create a brand new invite code
        reason:   `QueueUp LFG #${match_request_id}`,
      })

      // Track this channel so we can auto-delete it later
      tempChannels.set(channel.id, match_request_id)

      console.log(`[Bot] Created channel "${channel.name}" → invite: ${invite.url}`)

      // Return the invite URL to Laravel
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({
        channel_id: channel.id,
        invite_url:  invite.url,   // e.g. https://discord.gg/aBcDeF
      }))
    } catch (err) {
      console.error('[Bot] Error creating channel:', err)
      res.writeHead(500, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: err.message }))
    }
  })
})

// ─── Auto-delete empty temp channels after 10 minutes of inactivity ──────────
client.on('voiceStateUpdate', async (oldState, newState) => {
  const channelId = oldState.channelId
  if (!channelId || !tempChannels.has(channelId)) return

  const channel = oldState.guild.channels.cache.get(channelId)
  if (!channel) return

  // If the channel is now empty, schedule deletion
  if (channel.members.size === 0) {
    console.log(`[Bot] Channel ${channel.name} is empty — will delete in 10 min`)
    setTimeout(async () => {
      try {
        const ch = oldState.guild.channels.cache.get(channelId)
        if (ch && ch.members.size === 0) {
          await ch.delete('QueueUp: temp channel empty')
          tempChannels.delete(channelId)
          console.log(`[Bot] Deleted empty channel ${channel.name}`)
        }
      } catch (e) {
        console.error('[Bot] Failed to delete channel:', e.message)
      }
    }, 10 * 60 * 1000)
  }
})

// ─── Start ────────────────────────────────────────────────────────────────────
const BOT_HTTP_PORT = process.env.BOT_HTTP_PORT || 3001
server.listen(BOT_HTTP_PORT, () => {
  console.log(`[QueueUp Bot] HTTP webhook server listening on :${BOT_HTTP_PORT}`)
})

client.login(DISCORD_TOKEN)
