<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    public function run(): void
    {
        // Create Finance User
        User::create([
            'name' => 'Finance Team',
            'email' => 'finance@chocms.com',
            'password' => Hash::make('password123'),
            'role' => 'finance',
        ]);

        // Create Secretary User
        User::create([
            'name' => 'Church Secretary',
            'email' => 'secretary@chocms.com',
            'password' => Hash::make('password123'),
            'role' => 'secretary',
        ]);

        // Create Pastor User
        User::create([
            'name' => 'Head Pastor',
            'email' => 'pastor@chocms.com',
            'password' => Hash::make('password123'),
            'role' => 'pastor',
        ]);
    }
}