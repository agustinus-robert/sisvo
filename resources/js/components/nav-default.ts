import {
    LayoutGrid,
    ListTree,
    ListStartIcon,
    Settings,
    Shield,
    User,
    Tag,
    Tags,
    Menu,
    MenuSquare,
    Logs,
    ListCheck,
    Languages,
    PackagePlus,
    SquarePlay,
    FileKey,
} from 'lucide-react';

import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export const mainNavGroups: NavGroup[] = [
    {
        title: '',
        items: [
            {
                title: 'Dashboard',
                href: dashboard(),
                icon: LayoutGrid,
            },
        ],
    },

    {
        title: 'Master Data',
        items: [
            {
                title: 'Category',
                href: '/master/category',
                icon: Tags,
            },
            {
                title: 'Customer',
                href: '/account/user',
                icon: User,
            },
            {
                title: 'Video',
                href: '/master/video',
                icon: SquarePlay,
            },
        ],
    },

    {
        title: 'Transaksi',
        items: [
            {
                title: 'Pengjuan Akses Video',
                href: '#',
                icon: FileKey,
            },
            // {
            //     title: 'Permission',
            //     href: '/account/permission',
            //     icon: Shield,
            // },
        ],
    },

    // {
    //     title: 'Manajemen User',
    //     items: [
    //         {
    //             title: 'Role',
    //             href: '/account/role',
    //             icon: Settings,
    //         },
    //         // {
    //         //     title: 'Permission',
    //         //     href: '/account/permission',
    //         //     icon: Shield,
    //         // },
    //     ],
    // },
];
