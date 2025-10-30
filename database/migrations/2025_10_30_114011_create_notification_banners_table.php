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
        Schema::create('notification_banners', function (Blueprint $table) {
            $table->id();
            $table->string('message');                     // The notification message
            $table->string('type')->default('info');       // Type of notification (info, warning, success, error)
            $table->string('bg_color')->nullable();        // Custom background color
            $table->string('text_color')->nullable();      // Custom text color
            $table->boolean('is_active')->default(false);  // Whether the notification is currently active
            $table->dateTime('start_at')->nullable();      // When to start showing the notification
            $table->dateTime('end_at')->nullable();        // When to stop showing the notification
            $table->boolean('is_dismissible')->default(true); // Whether users can dismiss the notification
            $table->string('link_url')->nullable();        // Optional URL for "Learn More" or action button
            $table->string('link_text')->nullable();       // Text for the link button
            $table->integer('priority')->default(0);       // Priority level (higher numbers show first)
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notification_banners');
    }
};
