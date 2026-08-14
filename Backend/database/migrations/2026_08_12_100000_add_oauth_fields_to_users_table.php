<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('password')->nullable()->change();
            $table->string('provider')->nullable()->after('password');
            $table->string('provider_id')->nullable()->after('provider');
            $table->string('google_id')->nullable()->after('provider_id');
            $table->string('discord_id')->nullable()->after('google_id');
            $table->string('steam_id')->nullable()->after('discord_id');
            $table->string('epic_id')->nullable()->after('steam_id');
            $table->string('riot_id')->nullable()->after('epic_id');
            $table->string('avatar', 500)->nullable()->after('riot_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('password')->nullable(false)->change();
            $table->dropColumn([
                'provider',
                'provider_id',
                'google_id',
                'discord_id',
                'steam_id',
                'epic_id',
                'riot_id',
                'avatar',
            ]);
        });
    }
};
