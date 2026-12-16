<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Throwable;

class BackupDatabase extends Command
{
    protected $signature = 'app:backup-database';

    protected $description = 'Backup database Laravel';

    public function handle(): int
    {
        $this->info('Memulai backup database...');

        try {
            $exitCode = Artisan::call('backup:run', [
                '--only-db' => true,
            ]);

            $output = Artisan::output();

            if ($exitCode !== 0) {
                $this->error('Backup database gagal.');

                Log::error('Database backup failed', [
                    'output' => $output,
                ]);

                return self::FAILURE;
            }

            $this->info($output);
            $this->info('Backup database berhasil.');

            Log::info('Database backup completed');

            return self::SUCCESS;

        } catch (Throwable $e) {
            $this->error('Terjadi kesalahan: ' . $e->getMessage());

            Log::error('Database backup exception', [
                'message' => $e->getMessage(),
            ]);

            return self::FAILURE;
        }
    }
}
