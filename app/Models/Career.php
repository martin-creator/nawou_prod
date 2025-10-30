<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    protected $fillable = [
        'title',
        'description',
        'requirements',
        'how_to_apply',
        'thumbnail_image',
        'attachment_file',
        'status',
        'deadline',
    ];

    protected $casts = [
        'deadline' => 'datetime',
    ];
}
