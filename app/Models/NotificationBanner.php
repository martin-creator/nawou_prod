<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NotificationBanner extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<string>
     */
    protected $fillable = [
        'message',
        'type',
        'bg_color',
        'text_color',
        'is_active',
        'start_at',
        'end_at',
        'is_dismissible',
        'link_url',
        'link_text',
        'priority',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_active' => 'boolean',
        'is_dismissible' => 'boolean',
        'start_at' => 'datetime',
        'end_at' => 'datetime',
        'priority' => 'integer',
    ];

    /**
     * Scope a query to only include active notifications.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('start_at')
                    ->orWhere('start_at', '<=', now());
            })
            ->where(function ($q) {
                $q->whereNull('end_at')
                    ->orWhere('end_at', '>=', now());
            })
            ->orderBy('priority', 'desc');
    }
}
