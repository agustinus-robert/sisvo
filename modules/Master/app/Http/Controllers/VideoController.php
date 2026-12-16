<?php

namespace Modules\Master\App\Http\Controllers;

use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\Master\App\Models\Video;
use Modules\Master\App\Services\VideoService;
use Modules\Master\App\Http\Requests\VideoRequests;
use Modules\Master\App\Services\VideoUploadService;
use Pion\Laravel\ChunkUpload\Receiver\FileReceiver;
use Pion\Laravel\ChunkUpload\Exceptions\UploadMissingFileException;
use Inertia\Inertia;

class VideoController extends Controller
{
    public function __construct(protected VideoService $videoService) {}

    public function index(Request $request)
    {
        $data = $this->videoService->pagination($request);

        if ($request->filled('id')) {
            $data['video'] = Video::findOrFail($request->id);
        } else {
            $data['video'] = null;
        }

        $data['status'] = $this->videoService->extras()['types'];
        $data['categories'] = $this->videoService->extras()['categories'];

        return Inertia::render('master/video/index', $data);
    }

    public function store(VideoRequests $request)
    {
        try {
            $video = $this->videoService->form(null, validateRequest($request));

            return redirect()
                ->route('master.video.index')
                ->with('success', 'Video berhasil ditambahkan.')
                ->with('video_id', $video->id);

        } catch (\Throwable $e) {
            Log::error('Gagal menyimpan video:', [
                'error' => $e->getMessage(),
            ]);

            return back()
                ->with('error', 'Video gagal ditambahkan.')
                ->withInput();
        }
    }

    public function update(VideoRequests $request, Video $video)
    {
        try {
            $this->videoService->form($video->id, validateRequest($request));

            return redirect()
                ->route('master.video.index')
                ->with('success', 'Video berhasil diperbarui.')
                ->with('video_id', $video->id);

        } catch (\Throwable $e) {
            Log::error('Gagal memperbarui video:', [
                'error' => $e->getMessage(),
            ]);

            return back()
                ->with('error', 'Video gagal diperbarui.')
                ->withInput();
        }
    }

    public function destroy(Video $video)
    {
        try {
            $this->videoService->deletion($video->id);

            return redirect()
                ->route('master.video.index')
                ->with('success', 'Video berhasil dihapus.');

        } catch (\Throwable $e) {
            Log::error('Gagal menghapus video:', [
                'error' => $e->getMessage(),
            ]);

            return back()
                ->with('error', 'Video gagal dihapus.')
                ->withInput();
        }
    }

    public function upload(Request $request, int $video, FileReceiver $receiver, VideoUploadService $service) {
        $validated = $request->validate([
            'duration' => 'required|integer|min:0',
        ]);

        if (!$receiver->isUploaded()) {
            throw new UploadMissingFileException();
        }

        $save = $receiver->receive();

        if (!$save->isFinished()) {
            return response()->json([
                'success' => true,
                'progress' => $save->handler()->getPercentageDone(),
            ]);
        }

        $path = $service->storeUploadedFile(
            $video,
            $save->getFile(),
            $validated['duration']
        );

        return response()->json([
            'success' => true,
            'video_path' => $path,
        ]);
    }

    public function completeUpload(Request $request, int $video, VideoUploadService $service)
    {
        $validated = $request->validate([
            'upload_id' => 'required|string',
            'total_chunks' => 'required|integer|min:1',
            'duration' => 'required|integer|min:0',
            'filename' => 'required|string|max:255',
        ]);

        $path = $service->complete(
            $video,
            $validated['upload_id'],
            $validated['total_chunks'],
            $validated['duration'],
            $validated['filename']
        );

        return response()->json([
            'success' => true,
            'video_path' => $path,
        ]);
    }
}
