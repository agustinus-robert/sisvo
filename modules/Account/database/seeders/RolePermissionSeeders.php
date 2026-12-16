<?php

namespace Modules\Account\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Account\App\Http\Models\Role;
use Modules\Account\App\Http\Models\Permission;
use Modules\Account\App\Http\Models\RolePermission;

class RolePermissionSeeders extends Seeder
{
    public function run(): void
    {
        $roles = Role::query()->get()->keyBy('slug');
        $permissions = Permission::query()->get();

        foreach ($permissions as $permission) {
            foreach ($roles as $role) {
                $allowed = match ($role->slug) {
                    'admin' => ! in_array($permission->slug, [
                        'permission.manage',
                    ], true),

                    'customer' => in_array($permission->slug, [
                        'dashboard.view',
                        'video.view',
                        'approvideo.view',
                        'approvideo.create',
                        'approvideo.update',
                    ], true),

                    default => false,
                };

                if (! $allowed) {
                    continue;
                }

                RolePermission::withTrashed()->updateOrCreate(
                    [
                        'role_id' => $role->id,
                        'permission_id' => $permission->id,
                    ],
                    [
                        'deleted_at' => null,
                    ]
                );
            }
        }
    }
}