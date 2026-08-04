<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('player_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('gamer_tag')->nullable();
            $table->string('title')->nullable();
            $table->text('bio')->nullable();
            $table->string('primary_game')->nullable();
            $table->string('secondary_game')->nullable();
            $table->string('region')->nullable();
            $table->string('rank')->nullable();
            $table->string('rank_color')->nullable();
            $table->string('primary_role')->nullable();
            $table->string('secondary_role')->nullable();
            $table->json('playstyle_tags')->nullable();
            $table->boolean('mic_required')->default(false);
            $table->string('available_hours')->nullable();
            $table->string('discord_tag')->nullable();
            $table->string('riot_id')->nullable();
            $table->string('steam_id')->nullable();
            $table->string('avatar_color')->nullable();
            $table->string('banner_gradient')->nullable();
            $table->integer('reputation_score')->default(0);
            $table->string('win_rate')->nullable();
            $table->enum('status', ['Online', 'Looking for Squad', 'In Game', 'Offline'])->default('Offline');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('player_profiles');
    }
};
