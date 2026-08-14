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
        Schema::table('match_requests', function (Blueprint $table) {
            $table->string('platform')->nullable()->after('region');
            $table->string('rank')->nullable()->after('platform');
            $table->string('skill_level')->nullable()->after('rank');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('match_requests', function (Blueprint $table) {
            $table->dropColumn(['platform', 'rank', 'skill_level']);
        });
    }
};
