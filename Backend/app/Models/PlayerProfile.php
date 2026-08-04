<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PlayerProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'gamer_tag', 'title', 'bio', 'primary_game', 'secondary_game',
        'region', 'rank', 'rank_color', 'primary_role', 'secondary_role',
        'playstyle_tags', 'mic_required', 'available_hours', 'discord_tag',
        'riot_id', 'steam_id', 'avatar_color', 'banner_gradient',
        'reputation_score', 'win_rate', 'status',
    ];

    protected $casts = [
        'playstyle_tags' => 'array',
        'mic_required'   => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
