<?php

namespace Modules\Account\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PermissionRequests extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255']
        ];
    }
}
