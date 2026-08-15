<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('terms_of_use', function (Blueprint $table) {
            $table->id();
            $table->string('title')->default('Terms of Use');
            $table->longText('content');           // rich HTML / markdown content
            $table->string('version')->default('1.0');
            $table->timestamp('effective_date')->nullable();
            $table->boolean('is_published')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('terms_of_use');
    }
};

