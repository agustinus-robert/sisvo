<?php

namespace Modules\Master\App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Modules\Master\App\Models\Video;
use RuntimeException;

class VideoUploadService
{
    public function storeUploadedFile(int $videoId, UploadedFile $file, int $duration): string {
        $video = Video::findOrFail($videoId);

        $path = $file->store("videos/{$videoId}", 'local');

        if (!$path) {
            throw new RuntimeException('Gagal menyimpan video.');
        }

        $video->update([
            'video_path' => $path,
            'duration' => $duration,
        ]);

        return $path;
    }

    public function complete(int $videoId, string $uploadId, int $totalChunks, int $duration, string $originalName): string {
        $disk = Storage::disk('local');
        $directory = "video-chunks/{$videoId}/{$uploadId}";

        $filename = Str::uuid() . '.' . pathinfo(
            $originalName,
            PATHINFO_EXTENSION
        );

        $destination = "videos/{$videoId}/{$filename}";
        $disk->makeDirectory("videos/{$videoId}");
        $output = fopen($disk->path($destination), 'wb');

        try {
            for ($i = 0; $i < $totalChunks; $i++) {
                $chunkPath = "{$directory}/{$i}";

                if (!$disk->exists($chunkPath)) {
                    throw new RuntimeException(
                        "Chunk {$i} belum diterima."
                    );
                }

                $input = fopen($disk->path($chunkPath), 'rb');

                try {
                    stream_copy_to_stream($input, $output);
                } finally {
                    fclose($input);
                }
            }
        } catch (\Throwable $e) {
            $disk->delete($destination);

            throw $e;
        } finally {
            fclose($output);
        }

        Video::where('id', $videoId)
            ->update([
                'video_path' => $destination,
                'duration' => $duration,
                'updated_at' => now(),
            ]);

        $disk->deleteDirectory($directory);

        return $destination;
    }
}