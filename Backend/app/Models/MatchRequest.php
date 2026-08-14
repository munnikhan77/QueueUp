<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MatchRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'game', 'game_mode', 'role_needed', 'message',
        'mic_required', 'region', 'status', 'max_players',
        'platform', 'rank', 'skill_level',
        'discord_channel_id', 'discord_invite_url',
    ];

    protected $casts = [
        'mic_required' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Users who have joined this squad (host included).
     */
    public function members()
    {
        return $this->belongsToMany(User::class, 'match_request_members')
            ->withPivot('is_host', 'joined_at')
            ->withTimestamps();
    }

    public function isFull(): bool
    {
        return $this->members()->count() >= $this->max_players;
    }

    public function comments()
    {
        return $this->hasMany(Comment::class)->orderBy('id');
    }
}
