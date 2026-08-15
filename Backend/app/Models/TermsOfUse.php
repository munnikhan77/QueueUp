<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TermsOfUse extends Model
{
    protected $table = 'terms_of_use';

    protected $fillable = [
        'title', 'content', 'version', 'effective_date', 'is_published',
    ];

    protected $casts = [
        'is_published'   => 'boolean',
        'effective_date' => 'datetime',
    ];

    /** Always return the single published document. */
    public static function published(): ?self
    {
        return static::where('is_published', true)->latest()->first();
    }
}
