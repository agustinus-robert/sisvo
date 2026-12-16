<?php

namespace Modules\Account\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Account\App\Http\Models\Permission;
use Illuminate\Support\Facades\DB;

class PermissionSeeders extends Seeder
{
    public function run(): void
    {
        $permissions = [
            [
                'name' => 'Lihat Dashboard',
                'slug' => 'dashboard.view',
                'group' => 'Dashboard',
                'description' => 'Melihat halaman dashboard.',
            ],

            [
                'name' => 'Lihat Customer',
                'slug' => 'user.view',
                'group' => 'Pengguna',
                'description' => 'Melihat daftar customer.',
            ],
            [
                'name' => 'Tambah Customer',
                'slug' => 'user.create',
                'group' => 'Pengguna',
                'description' => 'Menambahkan customer baru.',
            ],
            [
                'name' => 'Ubah Customer',
                'slug' => 'user.update',
                'group' => 'Pengguna',
                'description' => 'Mengubah data customer.',
            ],
            [
                'name' => 'Hapus Customer',
                'slug' => 'user.delete',
                'group' => 'Pengguna',
                'description' => 'Menghapus customer.',
            ],

            [
                'name' => 'Lihat Role',
                'slug' => 'role.view',
                'group' => 'Role',
                'description' => 'Melihat daftar role.',
            ],
            [
                'name' => 'Tambah Role',
                'slug' => 'role.create',
                'group' => 'Role',
                'description' => 'Menambahkan role baru.',
            ],
            [
                'name' => 'Ubah Role',
                'slug' => 'role.update',
                'group' => 'Role',
                'description' => 'Mengubah data role.',
            ],
            [
                'name' => 'Hapus Role',
                'slug' => 'role.delete',
                'group' => 'Role',
                'description' => 'Menghapus role.',
            ],

            [
                'name' => 'Lihat Permission',
                'slug' => 'permission.view',
                'group' => 'Permission',
                'description' => 'Melihat daftar permission.',
            ],
            [
                'name' => 'Kelola Permission',
                'slug' => 'permission.manage',
                'group' => 'Permission',
                'description' => 'Mengelola permission aplikasi.',
            ],

            [
                'name' => 'Lihat Kategori',
                'slug' => 'category.view',
                'group' => 'Master',
                'description' => 'Melihat data kategori video.',
            ],
            [
                'name' => 'Tambah Kategori',
                'slug' => 'category.create',
                'group' => 'Master',
                'description' => 'Menambahkan kategori video.',
            ],
            [
                'name' => 'Ubah Kategori',
                'slug' => 'category.update',
                'group' => 'Master',
                'description' => 'Mengubah kategori video.',
            ],
            [
                'name' => 'Hapus Kategori',
                'slug' => 'category.delete',
                'group' => 'Master',
                'description' => 'Menghapus kategori video.',
            ],

            [
                'name' => 'Lihat Data Video',
                'slug' => 'video.view',
                'group' => 'Transaksi',
                'description' => 'Melihat pengeololaan video.',
            ],
            [
                'name' => 'Tambah Data Video',
                'slug' => 'video.create',
                'group' => 'Transaksi',
                'description' => 'Menambahkan data video.',
            ],
            [
                'name' => 'Ubah Data Video',
                'slug' => 'video.update',
                'group' => 'Transaksi',
                'description' => 'Mengubah data video.',
            ],
            [
                'name' => 'Hapus Data Video',
                'slug' => 'video.delete',
                'group' => 'Transaksi',
                'description' => 'Menghapus data video.',
            ],
            [
                'name' => 'Lihat Perizinan Video',
                'slug' => 'approvideo.view',
                'group' => 'Transaksi',
                'description' => 'Melihat pengeololaan video.',
            ],
            [
                'name' => 'Kelola Perizinan Data Video',
                'slug' => 'approvideo.update',
                'group' => 'Transaksi',
                'description' => 'Mengubah data video.',
            ],
            [
                'name' => 'Hapus Perizinan Video',
                'slug' => 'approvideo.delete',
                'group' => 'Transaksi',
                'description' => 'Menghapus data video.',
            ],
        ];

        foreach ($permissions as $permission) {
            Permission::withTrashed()->updateOrCreate(
                ['slug' => $permission['slug']],
                [
                    ...$permission,
                    'description' => null,
                    'deleted_at' => null,
                ]
            );
        }
    }
}