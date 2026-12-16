<?php

namespace Modules\Master\App\Http\Controllers;

use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\Master\App\Models\Category;
use Modules\Master\App\Services\CategoryService;
use Modules\Master\App\Http\Requests\CategoryRequests;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function __construct(protected CategoryService $categoryService) {}

    public function index(Request $request)
    {
        $data = $this->categoryService->pagination($request);
        
        if ($request->filled('id')) {
            $data['category'] = Category::findOrFail($request->id);
        } else {
            $data['category'] = null;
        }
        
        return Inertia::render('master/category/index', $data);
    }

    public function store(CategoryRequests $request)
    {
        try {
            $this->categoryService->form(null, validateRequest($request));

            return redirect()
                ->route('master.category.index')
                ->with('success', 'Kategori berhasil ditambahkan.');

        } catch (\Throwable $e) {
            Log::error('Gagal menyimpan kategori:', [
                'error' => $e->getMessage(),
            ]);

            return back()
                ->with('error', 'Kategori gagal ditambahkan.')
                ->withInput();
        }
    }

    public function update(CategoryRequests $request, Category $category)
    {
        try {
            $this->categoryService->form($category->id, validateRequest($request));

            return redirect()
                ->route('master.category.index')
                ->with('success', 'Ktegori berhasil diperbarui.');

        } catch (\Throwable $e) {
            Log::error('Gagal memperbarui kategori:', [
                'error' => $e->getMessage(),
            ]);

            return back()
                ->with('error', 'Kategori gagal diperbarui.')
                ->withInput();
        }
    }

    public function destroy(Category $category){
         try {
            $this->categoryService->deletion($category->id);

            return redirect()
                ->route('master.category.index')
                ->with('success', 'Kategori berhasil dihapus.');

        } catch (\Throwable $e) {
            Log::error('Gagal menghapus kategori:', [
                'error' => $e->getMessage(),
            ]);

            return back()
                ->with('error', 'Kategori gagal dihapus.')
                ->withInput();
        }
    }
}
