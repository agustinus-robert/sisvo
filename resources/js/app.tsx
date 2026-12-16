import React from 'react';
import { createInertiaApp } from '@inertiajs/react';
import VideoUploadToast from '@/components/video-upload-toast';

import '../css/app.css';
import 'leaflet/dist/leaflet.css';

import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import BoostrapScript from './BootstrapScript';
import { initializeTheme } from '@/hooks/use-appearance';

import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { configureEcho } from '@laravel/echo-react';

configureEcho({
    broadcaster: 'reverb',
});

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
type Theme = 'bootstrap' | 'tailwind';

const theme = (import.meta.env.VITE_THEME || 'tailwind') as Theme;
if (theme === 'bootstrap') {
    import('../css/themes/bootstrap.css');
} else {
    import('../css/themes/tailwind.css');
}

const pages = {
    ...import.meta.glob('./pages/**/*.tsx'),
    ...import.meta.glob('../../modules/**/resources/js/pages/**/*.tsx'),
};

const FrontLayout = ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
);

const frontPages = ['front/home/index'];

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    resolve: async (name) => {
        let loader = pages[`./pages/${name}.tsx` as keyof typeof pages];

        if (!loader) {
            const parts = name.split('/');
            const module = parts.shift();

            if (module) {
                const moduleName =
                    module.charAt(0).toUpperCase() + module.slice(1);

                const target = `modules/${moduleName}/resources/js/pages/${parts.join('/')}.tsx`;

                const key = Object.keys(pages).find((page) =>
                    page.includes(target),
                );

                if (key) {
                    loader = pages[key as keyof typeof pages];
                }
            }
        }

        if (!loader) {
            throw new Error(`Page not found: ${name}`);
        }

        const page = await loader();

        return (page as { default: React.ComponentType }).default;
    },

    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;

            case frontPages.includes(name):
                return FrontLayout;

            case name.startsWith('auth/'):
                return AuthLayout;

            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];

            default:
                return AppLayout;
        }
    },

    strictMode: true,

    withApp(app) {
        return (
            <TooltipProvider>
                {theme === 'bootstrap' && <BoostrapScript />}

                {app}
                <VideoUploadToast />
                <Toaster position="top-right" richColors />
            </TooltipProvider>
        );
    },

    progress: {
        color: '#4B5563',
    },
});

initializeTheme();
