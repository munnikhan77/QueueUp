<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('country')->nullable()->after('avatar');
            $table->string('dob')->nullable()->after('country');
            $table->string('gender')->nullable()->after('dob');
            $table->json('games')->nullable()->after('gender');
            $table->json('languages')->nullable()->after('games');
            $table->string('interest')->nullable()->after('languages');
            $table->text('about_me')->nullable()->after('interest');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['country', 'dob', 'gender', 'games', 'languages', 'interest', 'about_me']);
        });
    }
};
