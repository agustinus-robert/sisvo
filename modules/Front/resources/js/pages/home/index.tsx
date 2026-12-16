import { Link, router, usePage } from '@inertiajs/react';
import { House, LogIn, LogOut, ShieldCheck } from 'lucide-react';

export default function Home() {
    const { auth } = usePage().props as {
        auth: {
            user: { id: number } | null;
        };
    };

    return (
        <div className="min-vh-100 d-flex flex-column bg-white">
            <nav className="navbar navbar-expand bg-white border-bottom px-3 px-md-5">
                <div className="container-fluid">
                    <Link
                        href="/"
                        className="navbar-brand fw-semibold d-flex align-items-center gap-2"
                    >
                        <span className="bg-danger text-white rounded px-2 py-1">
                            L
                        </span>
                        Laravel React
                    </Link>

                    <div className="d-flex align-items-center gap-3">
                        <Link
                            href="/"
                            className="nav-link d-flex align-items-center gap-2"
                        >
                            <House size={17} />
                            Beranda
                        </Link>

                        {auth.user ? (
                            <button
                                type="button"
                                className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2"
                                onClick={() => router.post('/logout')}
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        ) : (
                            <Link
                                href="/login"
                                className="btn btn-primary btn-sm d-flex align-items-center gap-2"
                            >
                                <LogIn size={16} />
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            <main className="d-flex align-items-center justify-content-center py-4 container flex-grow-1">
                <div
                    className="w-100 rounded-3 d-flex align-items-center justify-content-center text-white p-4 text-center"
                    style={{
                        minHeight: '460px',
                        backgroundImage:
                            "linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url('/laravel.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div>
                        <h1 className="display-4 fw-bold mb-3">
                            Selamat Datang
                        </h1>

                        <p className="lead mb-4">
                            Selamat datang di Laravel React Starter.
                        </p>

                        <Link
                            href={auth.user ? '/dashboard' : '/login'}
                            className="btn btn-primary btn-lg d-inline-flex align-items-center gap-2"
                        >
                            <ShieldCheck size={20} />
                            {auth.user ? 'Dashboard Admin' : 'Login Admin'}
                        </Link>
                    </div>
                </div>
            </main>

            <footer className="border-top text-body-secondary py-3 small text-center">
                © {new Date().getFullYear()} Laravel React. All rights reserved.
            </footer>
        </div>
    );
}
