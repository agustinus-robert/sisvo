<?php

namespace Modules\Account\Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\Account\App\Http\Models\Role;

class RoleUserSeeders extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'email' => 'admin@gmail.com',
                'role' => 'admin',
            ],
            [
                'email' => 'tina@gmail.com',
                'role' => 'customer',
            ],
            [
                'email' => 'agus@gmail.com',
                'role' => 'customer',
            ],
        ];

        foreach ($users as $data) {
            $user = User::query()
                ->where('email', $data['email'])
                ->first();

            $role = Role::query()
                ->where('slug', $data['role'])
                ->first();

            if (! $user || ! $role) {
                continue;
            }

            $role->users()->syncWithoutDetaching([
                $user->id,
            ]);
        }
    }
}
