<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        try {
            User::factory()->create([
                'name' => 'Muzoora Barnabas',
                'email' => 'bmuzoora@gmail.com',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]);
        } catch (\Throwable $th) {
            echo 'That user already exists';
        }
    }
}
