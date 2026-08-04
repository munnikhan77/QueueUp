<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@queueup.gg'],
            [
                'name'     => 'QueueUp Admin',
                'username' => 'admin',
                'email'    => 'admin@queueup.gg',
                'password' => Hash::make('Admin@123'),
                'role'     => 'admin',
                'status'   => 'active',
            ]
        );

        $this->command->info('Admin user created: admin@queueup.gg / Admin@123');
    }
}
