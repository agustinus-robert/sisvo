<?php

namespace Modules\Master\App\Repositories;
use Modules\Master\App\Models\Category;

class CategoryRepository
{
    public function list(){
        return Category::get();
    }

    public function stored($array)
    {
        $category = new Category();

        $category->fill($array);
        $category->save();

        return $category;
    }

    public function getFromId($id)
    {
        return Category::where('id', $id)->get();
    }

    public function updated($id, $array)
    {
        $category = Category::findOrFail($id);

        $category->fill($array);
        $category->save();

        return $category;
    }

    public function deleted($id)
    {
        $category = Category::findOrFail($id);

        return $category->delete();
    }
}
