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
        Schema::table('messages', function (Blueprint $table) {
            $table->foreignId('reply_to_message_id')->nullable()->after('conversation_id')
                ->constrained('messages')->nullOnDelete();
            // Points at the *original* message even if forwarded more than
            // once, so we never build a forward-of-a-forward chain.
            $table->foreignId('forwarded_from_message_id')->nullable()->after('reply_to_message_id')
                ->constrained('messages')->nullOnDelete();
            $table->boolean('is_deleted')->default(false)->after('body');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('messages', function (Blueprint $table) {
            $table->dropConstrainedForeignId('reply_to_message_id');
            $table->dropConstrainedForeignId('forwarded_from_message_id');
            $table->dropColumn('is_deleted');
        });
    }
};
