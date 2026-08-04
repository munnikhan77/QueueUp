<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MatchRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'game', 'game_mode', 'role_needed', 'message',
        'mic_required', 'region', 'status',
    ];

    protected $casts = [
        'mic_required' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
