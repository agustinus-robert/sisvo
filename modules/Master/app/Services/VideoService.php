<?php

namespace Modules\Master\App\Services;

use Modules\Master\App\Models\Video;
use Modules\Master\App\Enums\VideoStatus;
use Modules\Master\App\Repositories\CategoryRepository;
use Modules\Master\App\Repositories\VideoRepository;

class VideoService
{
    public function __construct(
        protected VideoRepository $videoRepository
    ) {}

    public function pagination($request)
    {
        $videoData = Video::query()
        ->with('category:id,name')
        ->dateRange($request->start_date, $request->end_date)
        ->name($request->name)
        ->paginate(10);

        return [
            'videos' => $videoData->getCollection()->map(function ($video) {
                return [
                    'value' => [
                        'id' => $video->id,
                        'category' => $video->category->id,
                        'title' => $video->name,
                        'slug' => $video->slug,
                        'thumbnail' => $video->thumbnail,
                        'video_path' => $video->video_path
                    ],
                ];
            })->values(),
            'pagination' => [
                'current_page' => $videoData->currentPage(),
                'last_page' => $videoData->lastPage(),
                'from' => $videoData->firstItem(),
                'total' => $videoData->total(),
                'next_page' => $videoData->nextPageUrl(),
                'before_page' => $videoData->previousPageUrl()
            ],
        ];
    }

    public function form($id = null, array $data = [])
    {
        if (empty($id)) {
            return $this->videoRepository->stored($data);
        }

        return $this->videoRepository->updated($id, $data);
    }

    public function deletion($id)
    {
        return $this->videoRepository->deleted($id);
    }

    public function extras(){
        $types = VideoStatus::options();

        return [
            'categories' => formatOptions(app(CategoryRepository::class)->list()),
            'types' => $types
        ];
    }
}
