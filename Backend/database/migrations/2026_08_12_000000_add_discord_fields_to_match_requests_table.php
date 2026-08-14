<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('match_requests', function (Blueprint $table) {
            $table->string('discord_channel_id')->nullable()->after('status');
            $table->string('discord_invite_url')->nullable()->after('discord_channel_id');
        });
    }

    public function down(): void
    {
        Schema::table('match_requests', function (Blueprint $table) {
            $table->dropColumn(['discord_channel_id', 'discord_invite_url']);
        });
    }
};
