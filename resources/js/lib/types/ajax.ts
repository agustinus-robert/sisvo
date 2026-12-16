import { router } from '@inertiajs/react';
import type { FormDataConvertible } from '@inertiajs/core';

export interface UpsertData {
    routeName: string;
    method: 'post' | 'put' | 'patch';
    params?: Record<string, string | number>;
    data: Parameters<typeof router.post>[1];
    setSpinner: (value: boolean) => void;
    setProgress: (value: number) => void;
    setErrors: (errors: Record<string, string>) => void;
}

export interface GetData {
    routeName: string;
    data?: Record<string, FormDataConvertible>;
    setSpinner: (value: boolean) => void;
    setErrors: (errors: Record<string, string>) => void;
}

export interface EditData {
    routeName: string;
    params: Record<string, string | number>;
    only?: string[];
    setSpinner: (value: boolean) => void;
    setErrors: (errors: Record<string, string>) => void;
}

export interface DeleteData {
    routeName: string;
    params: Record<string, string | number | number[]>;
    setSpinner: (value: boolean) => void;
}
