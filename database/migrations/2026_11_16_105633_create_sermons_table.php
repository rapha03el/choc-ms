<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sermons', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('speaker');
            $table->date('sermon_date');
            $table->text('description')->nullable();
            $table->string('file_path'); // Stores the path to the MP3 or PDF
            $table->enum('file_type', ['audio', 'document']);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sermons');
    }
};