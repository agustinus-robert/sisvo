<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Modules\Account\Database\Seeders\RoleSeeders;
use Modules\Account\Database\Seeders\PermissionSeeders;
use Modules\Account\Database\Seeders\RolePermissionSeeders;
use Modules\Account\Database\Seeders\RoleUserSeeders;
use Modules\Master\Database\Seeders\ProvinceSeeder;
use Modules\Master\Database\Seeders\RegencySeeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('adm123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'tina@gmail.com'],
            [
                'name' => 'Tina',
                'password' => Hash::make('usr123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'agus@gmail.com'],
            [
                'name' => 'Agus',
                'password' => Hash::make('usr445'),
            ]
        );

        $this->call([
            RoleSeeders::class,
            PermissionSeeders::class,
            RolePermissionSeeders::class,
            RoleUserSeeders::class
        ]);
    }
}
