<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('notify_email_activity')->default(true)->after('role');
            $table->boolean('notify_email_digest')->default(true)->after('notify_email_activity');
            $table->boolean('notify_push')->default(true)->after('notify_email_digest');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['notify_email_activity', 'notify_email_digest', 'notify_push']);
        });
    }
};
