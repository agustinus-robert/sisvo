# Sistem Informasi Video

Aplikasi Pengelolaan Data Video.

## Teknologi yang Digunakan

- PHP 8.4
- Laravel 13
- Node.js 24
- React
- TypeScript
- Inertia.js
- Vite
- MySQL 8.4
- Redis 7
- Laravel Reverb
- Docker Compose

## Persyaratan

Pastikan sudah menginstal:

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Git

PHP, Composer, Node.js, dan MySQL tidak perlu diinstal secara manual di komputer karena sudah disediakan melalui Docker.

## Cara Menjalankan Aplikasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd <nama folder hasil clone anda>
```

### 2. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`:

**Linux/Mac**

```bash
cp .env.example .env
```

**Windows**

```bash
cp .env.example .env
```

Pastikan konfigurasi `.env` sesuai dengan konfigurasi Docker Compose.

```env
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=sisvo
DB_USERNAME=root
DB_PASSWORD=root

REDIS_CLIENT=phpredis
REDIS_HOST=redis
REDIS_PORT=6379

BROADCAST_CONNECTION=reverb
REVERB_HOST=reverb
REVERB_PORT=8080
REVERB_SCHEME=http

VITE_REVERB_HOST=127.0.0.1
VITE_REVERB_PORT=8080
VITE_REVERB_SCHEME=http
```

### 3. Build dan Jalankan Aplikasi

Jalankan perintah berikut:

```bash
docker compose up -d --build
```

Setelah build selesai, jalankan generate key:

```bash
docker compose exec app php artisan key:generate --force
```

Lalu masukkan perintah berikut untuk melihat proses aplikasi:

```bash
docker compose logs -f app
```

Setelah muncul informasi "vite running", "reverb running", dan "server running", akses:

```bash
http://localhost:8000
```

Docker akan menjalankan seluruh service aplikasi secara otomatis.

Container aplikasi akan menjalankan:

- `npm install` untuk menginstal dependensi JavaScript.
- Vite Development Server untuk menjalankan frontend.
- Laravel Development Server untuk menjalankan backend.

Sementara itu, MySQL, Redis, dan Laravel Reverb berjalan pada container masing-masing.

### 4. Akses Aplikasi

Setelah seluruh container berhasil berjalan, aplikasi dapat diakses melalui browser:

| Service                 | URL                   |
| ----------------------- | --------------------- |
| Laravel Application     | http://localhost:8000 |
| Vite Development Server | http://localhost:5173 |
| Laravel Reverb          | http://localhost:8080 |

### 5. Akses User

Pengguna yang bisa diuji coba:

| Username        | Password | Role     |
| --------------- | -------- | -------- |
| admin@gmail.com | adm123   | admin    |
| tina@gmail.com  | usr123   | customer |
| agus@gmail.com  | usr445   | customer |

## Instalasi Manual (Tanpa Docker)

Jika ingin menjalankan aplikasi tanpa Docker, pastikan sudah menginstal PHP 8.4, Composer, Node.js 24, NPM, MySQL 8.4, dan Redis 7.

### 1. Clone Repository

```bash
git clone <repository-url>
cd <nama folder hasil clone anda>
```

### 2. Install Dependency

Install dependency Laravel:

```bash
composer install
```

Install dependency JavaScript:

```bash
npm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Sesuaikan konfigurasi database dan service pada file `.env` dengan lingkungan lokal.

Contoh konfigurasi:

```env
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=sisvo
DB_USERNAME=root
DB_PASSWORD=

REDIS_CLIENT=phpredis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

Pastikan database `sisvo` sudah dibuat dan MySQL serta Redis sudah berjalan.

### 4. Generate Application Key

```bash
php artisan key:generate
```

### 5. Jalankan Migrasi dan Seeder

Jalankan perintah berikut untuk melakukan instalasi database, migrasi tabel, dan seeder:

```bash
php artisan app:install
```

### 6. Jalankan Aplikasi

Jalankan Laravel:

```bash
php artisan serve
```

Jalankan Vite pada terminal terpisah:

```bash
npm run dev
```

Aplikasi dapat diakses melalui:

```bash
http://127.0.0.1:8000
```

## Catatan

- Pastikan Docker Desktop sudah berjalan sebelum menjalankan aplikasi menggunakan Docker.
- Vite berjalan secara otomatis bersama container aplikasi.
- Dependensi NPM diinstal secara otomatis.
- Laravel dan Reverb berjalan pada container yang terpisah.
- MySQL dan Redis menggunakan healthcheck untuk memastikan service siap sebelum container yang bergantung padanya dijalankan.
- Setelah instalasi awal, gunakan `docker compose up -d` untuk menjalankan kembali aplikasi tanpa melakukan build ulang.
- Untuk instalasi manual, pastikan seluruh service yang dibutuhkan, seperti MySQL dan Redis, sudah berjalan.
