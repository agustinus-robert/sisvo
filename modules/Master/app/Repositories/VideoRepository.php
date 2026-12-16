<?php

namespace Modules\Master\App\Repositories;
use Modules\Master\App\Models\Video;

class VideoRepository
{
    public function list(){
        return Video::get();
    }

    public function stored($array)
    {
        $video = new Video();

        $video->fill($array);
        $video->save();

        return $video;
    }

    public function getFromId($id)
    {
        return Video::where('id', $id)->get();
    }

    public function updated($id, $array)
    {
        $video = Video::findOrFail($id);

        $video->fill($array);
        $video->save();

        return $video;
    }

    public function deleted($id)
    {
        $video = Video::findOrFail($id);

        return $video->delete();
    }
}
