<?php

namespace Modules\Master\App\Services;

use Modules\Master\App\Models\Category;
use Modules\Master\App\Repositories\CategoryRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class CategoryService
{
    public function __construct(
        protected CategoryRepository $categoryRepository
    ) {}

    public function pagination($request)
    {
        $categoryData = Category::query()
        ->dateRange($request->start_date, $request->end_date)
        ->name($request->name)
        ->paginate(10);

        return [
            'categories' => $categoryData->getCollection()->map(function ($category) {
                return [
                    'value' => [
                        'id' => $category->id,
                        'name' => $category->name,
                        'slug' => $category->slug,
                        'description' => $category->description,
                    ],
                ];
            })->values(),
            'pagination' => [
                'current_page' => $categoryData->currentPage(),
                'last_page' => $categoryData->lastPage(),
                'from' => $categoryData->firstItem(),
                'total' => $categoryData->total(),
                'next_page' => $categoryData->nextPageUrl(),
                'before_page' => $categoryData->previousPageUrl()
            ],
        ];
    }

    public function form($id = null, array $data = [])
    {
        if (empty($id)) {
            return $this->categoryRepository->stored($data);
        }

        return $this->categoryRepository->updated($id, $data);
    }

    public function deletion($id)
    {
        return $this->categoryRepository->deleted($id);
    }
}
