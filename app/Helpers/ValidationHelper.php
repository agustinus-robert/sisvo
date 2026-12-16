<?php

use Illuminate\Support\Facades\Validator;

if (! function_exists('validateRequest')) {
    function validateRequest($request): array
    {
        $validator = Validator::make(
            $request->all(),
            $request->rules(),
            $request->messages()
        );

        if ($validator->fails()) {
            back()->withErrors($validator)->withInput()->throwResponse();
        }

        return $validator->validated();
    }
}

if (!function_exists('formatOptions')) {
    function formatOptions($items)
    {
        return $items->map(fn ($item) => [
            'name' => $item->name,
            'value' => $item->id,
        ])->toArray();
    }
}