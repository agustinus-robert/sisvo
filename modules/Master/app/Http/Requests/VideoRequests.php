<?php

namespace Modules\Master\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VideoRequests extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'id' => 'nullable|integer|exists:mst_videos,id',
            'category_id' => 'required|integer|exists:mst_categories,id',
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'video_path' => 'nullable|string|max:255',
            'duration' => 'nullable|integer|min:0',
            'status' => 'required|in:draft,published,archived',
        ];
    }

    public function messages(): array
    {
        return [
            'id.exists' => 'Video tidak ditemukan.',

            'category_id.required' => 'Kategori wajib dipilih.',
            'category_id.integer' => 'Kategori tidak valid.',
            'category_id.exists' => 'Kategori tidak ditemukan.',

            'title.required' => 'Judul wajib diisi.',
            'title.string' => 'Judul harus berupa teks.',
            'title.max' => 'Judul maksimal 255 karakter.',

            'slug.required' => 'Slug wajib diisi.',
            'slug.string' => 'Slug harus berupa teks.',
            'slug.max' => 'Slug maksimal 255 karakter.',

            'description.string' => 'Deskripsi harus berupa teks.',

            'thumbnail.string' => 'Thumbnail harus berupa teks.',
            'thumbnail.max' => 'Thumbnail maksimal 255 karakter.',

            'video_path.string' => 'Path video harus berupa teks.',
            'video_path.max' => 'Path video maksimal 255 karakter.',

            'duration.integer' => 'Durasi harus berupa angka.',
            'duration.min' => 'Durasi tidak boleh kurang dari 0.',

            'status.required' => 'Status wajib dipilih.',
            'status.in' => 'Status video tidak valid.',
        ];
    }
}
