<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CookiePolicy extends Model
{
    protected $fillable = ['title', 'content', 'version', 'effective_date', 'is_published'];

    protected $casts = [
        'is_published'   => 'boolean',
        'effective_date' => 'datetime',
    ];

    public static function published(): ?self
    {
        return static::where('is_published', true)->latest()->first();
    }
}
