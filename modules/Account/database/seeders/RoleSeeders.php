<?php

namespace Modules\Account\Database\Seeders;

use Modules\Account\App\Http\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeders extends Seeder
{
    public function run(): void
    {
        $roles = [
            [
                'name' => 'Admin',
                'slug' => 'admin',
                'description' => 'Mengelola data dan operasional sistem seperti menambahkan data video, approval, menghapus customer.',
            ],
            [
                'name' => 'Customer',
                'slug' => 'customer',
                'description' => 'Pelanggan penikmat atau streamer video',
            ],
        ];

        foreach ($roles as $data) {
            Role::withTrashed()->updateOrCreate(
                ['name' => $data['name']],
                [
                    ...$data,
                    'deleted_at' => null,
                ]
            );
        }
    }
}
