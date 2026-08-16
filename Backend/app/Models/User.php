<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'name',
        'username',
        'email',
        'password',
        'role',
        'status',
        'last_login_at',
        'provider',
        'provider_id',
        'google_id',
        'discord_id',
        'steam_id',
        'epic_id',
        'riot_id',
        'avatar',
        'notify_email_activity',
        'notify_email_digest',
        'notify_push',
        'country',
        'dob',
        'gender',
        'games',
        'languages',
        'interest',
        'about_me',
    ];

    /**
     * The attributes that should be hidden for serialization.
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at'      => 'datetime',
            'password'               => 'hashed',
            'last_login_at'          => 'datetime',
            'notify_email_activity'  => 'boolean',
            'notify_email_digest'    => 'boolean',
            'notify_push'            => 'boolean',
            'games'                  => 'array',
            'languages'              => 'array',
        ];
    }

    public function profile()
    {
        return $this->hasOne(\App\Models\PlayerProfile::class);
    }

    public function matchRequests()
    {
        return $this->hasMany(\App\Models\MatchRequest::class);
    }

    public function conversations()
    {
        return $this->belongsToMany(\App\Models\Conversation::class)
            ->withPivot('last_read_message_id', 'last_delivered_message_id')
            ->withTimestamps();
    }

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }
}
