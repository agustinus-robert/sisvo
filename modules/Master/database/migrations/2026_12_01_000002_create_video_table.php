
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Modules\Master\App\Enums\VideoStatus;
use Modules\Transaction\App\Enums\VideoAccessRequestStatus;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mst_videos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')
                ->constrained('mst_categories')
                ->cascadeOnDelete();

            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('thumbnail')->nullable();
            $table->string('video_path')->nullable();
            $table->unsignedInteger('duration')->nullable();
            $table->enum('status', array_column(VideoStatus::cases(), 'value'))->default(VideoStatus::DRAFT->value);
            $table->timestamps();
        });

        Schema::create('video_access_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('video_id')
                ->constrained('mst_videos')
                ->cascadeOnDelete();

            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            $table->text('reason')->nullable();

            $table->enum('status', array_column(VideoAccessRequestStatus::cases(), 'value'))
                ->default(VideoAccessRequestStatus::PENDING->value);

            $table->timestamps();

            $table->unique(['video_id', 'user_id']);
        });

        Schema::create('video_access_approvals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('video_access_request_id')
                ->constrained('video_access_requests')
                ->cascadeOnDelete();

            $table->foreignId('approved_by')
                ->constrained('users')
                ->cascadeOnDelete();

            $table->timestamp('starts_at');
            $table->timestamp('expires_at');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('video_access_approvals');
        Schema::dropIfExists('video_access_requests');
        Schema::dropIfExists('mst_videos');
    }
};
