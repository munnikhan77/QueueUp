<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Call extends Model
{
    use HasFactory;

    protected $fillable = [
        'conversation_id', 'caller_id', 'callee_id',
        'status', 'started_at', 'ended_at',
    ];

    protected $casts = [
        'started_at' => 'datetime',
        'ended_at'   => 'datetime',
    ];

    public function conversation()
    {
        return $this->belongsTo(Conversation::class);
    }

    public function caller()
    {
        return $this->belongsTo(User::class, 'caller_id');
    }

    public function callee()
    {
        return $this->belongsTo(User::class, 'callee_id');
    }

    public function durationSeconds(): ?int
    {
        if (!$this->started_at || !$this->ended_at) {
            return null;
        }

        return $this->started_at->diffInSeconds($this->ended_at, absolute: true);
    }

    public function toApiArray(): array
    {
        $callerProfile = $this->caller->profile;
        $calleeProfile = $this->callee->profile;

        return [
            'id'               => $this->id,
            'conversation_id'  => $this->conversation_id,
            'status'           => $this->status,
            'started_at'       => $this->started_at?->toIso8601String(),
            'ended_at'         => $this->ended_at?->toIso8601String(),
            'duration_seconds' => $this->durationSeconds(),
            'caller'           => [
                'id'      => $this->caller->id,
                'name'    => $callerProfile->gamer_tag ?? $this->caller->username,
                'initial' => strtoupper(substr($callerProfile->gamer_tag ?? $this->caller->username, 0, 1)),
                'color'   => $callerProfile->avatar_color ?? '#7c3aed',
            ],
            'callee'           => [
                'id'      => $this->callee->id,
                'name'    => $calleeProfile->gamer_tag ?? $this->callee->username,
                'initial' => strtoupper(substr($calleeProfile->gamer_tag ?? $this->callee->username, 0, 1)),
                'color'   => $calleeProfile->avatar_color ?? '#7c3aed',
            ],
        ];
    }
}
