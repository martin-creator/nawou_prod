<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class StoryVideo extends Model
{
    // title, description, video
    protected $fillable = ['video'];

    public function getVideoAttribute($value)
    {
        return $value ? Storage::url( $value) : null;
    }
}
