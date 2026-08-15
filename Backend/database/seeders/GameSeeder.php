<?php

namespace Database\Seeders;

use App\Models\Game;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class GameSeeder extends Seeder
{
    /**
     * Reconciled union of the app's previous hardcoded game lists (landing
     * page, dashboard filter pills, create-post modal) into one catalog.
     */
    public function run(): void
    {
        $games = [
            ['name' => 'Valorant',           'icon' => '🎯', 'genre' => 'Tactical FPS'],
            ['name' => 'PUBG',                'icon' => '🪖', 'genre' => 'Battle Royale'],
            ['name' => 'Call of Duty',        'icon' => '💥', 'genre' => 'FPS · Battle Royale'],
            ['name' => 'League of Legends',   'icon' => '⚔️', 'genre' => 'MOBA'],
            ['name' => 'Mobile Legends',      'icon' => '🏆', 'genre' => 'MOBA · Mobile'],
            ['name' => 'Apex Legends',        'icon' => '🎮', 'genre' => 'Battle Royale'],
            ['name' => 'Overwatch 2',         'icon' => '🎮', 'genre' => 'Hero Shooter'],
            ['name' => 'Counter-Strike 2',    'icon' => '🎮', 'genre' => 'Tactical FPS'],
            ['name' => 'Clash Royale',        'icon' => '👑', 'genre' => 'Strategy · Mobile'],
            ['name' => 'eFootball',           'icon' => '⚽', 'genre' => 'Sports · Simulation'],
        ];

        foreach ($games as $i => $game) {
            Game::updateOrCreate(
                ['slug' => Str::slug($game['name'])],
                [
                    'name'       => $game['name'],
                    'icon'       => $game['icon'],
                    'genre'      => $game['genre'],
                    'is_active'  => true,
                    'sort_order' => $i + 1,
                ]
            );
        }

        $this->command->info('Seeded '.count($games).' games.');
    }
}
