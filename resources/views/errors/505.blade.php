<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>505 - Versi HTTP Tidak Didukung</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f8f9fa;
            color: #212529;
        }

        .container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 20px;
        }

        h1 {
            font-size: 100px;
            margin: 0;
            color: #dc3545;
        }

        h2 { margin: 10px 0; }
        p { color: #6c757d; }

        a {
            display: inline-block;
            margin-top: 15px;
            padding: 12px 22px;
            background: #0d6efd;
            color: white;
            text-decoration: none;
            border-radius: 6px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div>
            <h1>505</h1>
            <h2>Versi HTTP Tidak Didukung</h2>
            <p>Server tidak mendukung versi protokol HTTP yang digunakan oleh permintaan ini.</p>
            <a href="{{ url('/') }}">Kembali ke Beranda</a>
        </div>
    </div>
</body>
</html>