<?php

namespace Modules\Master\App\Models;

use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    public $table = "mst_videos";
    protected $guarded = [];


    public function scopeDateRange($query, ?string $startDate = null, ?string $endDate = null){
        $condition = [];
        if (filled($startDate) && (!filled($endDate) || strtotime($startDate) <= strtotime($endDate))) {
            $condition[] = function($query) use ($startDate) {
                $query->where('created_at', '>=', $startDate);
            };
        }

        if (filled($endDate) && (!filled($startDate) || strtotime($endDate) >= strtotime($startDate))) {
            $condition[] = function($query) use ($endDate){
                $query->where('created_at', '<=', $endDate);
            };
        }

        return $query->when(!empty($condition), function ($query) use ($condition) {
            foreach($condition as $callback){
                $callback($query);
            }
        });
    }

    public function scopeName($query, ?string $name = null)
    {
        $condition = [];

        if (filled($name)) {
            $condition[] = function ($query) use ($name) {
                $query->where('name', 'like', "%{$name}%")
                    ->orWhere('slug', 'like', "%{$name}%");
            };
        }

        return $query->when(!empty($condition), function ($query) use ($condition) {
            foreach ($condition as $callback) {
                $callback($query);
            }
        });
    }

    public function category(){
        return $this->belongsTo(Category::class, 'category_id');
    }
}