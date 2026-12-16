import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { ajaxCallbacks } from './ajax-callbacks';
import axios from 'axios';
import Resumable from 'resumablejs';
import type { UpsertData, GetData, EditData, DeleteData } from './types/ajax';

export interface VideoUpload {
    videoId: number;
    filename: string;
    progress: number;
    status: 'uploading' | 'completed' | 'failed';
}

export function upsertData({
    routeName,
    params,
    method,
    data,
    setSpinner,
    setProgress,
    setErrors,
}: UpsertData) {
    router.visit(route(routeName, params), {
        method,
        data,
        forceFormData: true,
        preserveState: true,
        ...ajaxCallbacks(),
        onStart: () => {
            setSpinner(true);
        },

        onProgress: (progress) => {
            setProgress(progress?.percentage ?? 0);
        },

        onError: (errors) => {
            setErrors(errors);
        },
        onFinish: () => {
            setSpinner(false);
            setProgress(0);
        },
    });
}

export function getData({ routeName, data, setSpinner, setErrors }: GetData) {
    router.get(route(routeName), data, {
        preserveState: true,
        ...ajaxCallbacks(),
        onStart: () => {
            setSpinner(true);
        },
        onError: (errors) => {
            setErrors(errors);
        },
        onFinish: () => {
            setSpinner(false);
        },
    });
}

export function editData({
    routeName,
    params,
    only,
    setSpinner,
    setErrors,
}: EditData) {
    router.get(
        route(routeName, params),
        {},
        {
            only,
            preserveState: true,
            preserveScroll: true,
            ...ajaxCallbacks(),
            onStart: () => {
                setSpinner(true);
            },
            onError: (errors) => {
                setErrors(errors);
            },
            onFinish: () => {
                setSpinner(false);
            },
        },
    );
}

export function deleteData({ routeName, params, setSpinner }: DeleteData) {
    router.delete(route(routeName, params), {
        ...ajaxCallbacks(),

        onStart: () => {
            setSpinner(true);
        },

        onFinish: () => {
            setSpinner(false);
        },
    });
}

export interface VideoUpload {
    videoId: number;
    filename: string;
    progress: number;
    status: 'uploading' | 'completed' | 'failed';
}

let uploads: VideoUpload[] = [];

const listeners = new Set<(uploads: VideoUpload[]) => void>();

function notify() {
    listeners.forEach((listener) => listener([...uploads]));
}

export function subscribeVideoUploads(
    callback: (uploads: VideoUpload[]) => void,
) {
    listeners.add(callback);
    callback(getVideoUploads());

    return () => {
        listeners.delete(callback);
    };
}

export async function uploadVideo({
    videoId,
    file,
    duration,
}: {
    videoId: number;
    file: File;
    duration: number;
}) {
    function update(data: Partial<VideoUpload>) {
        uploads = uploads.map((item) =>
            item.videoId === videoId ? { ...item, ...data } : item,
        );

        notify();
    }

    uploads = [
        ...uploads.filter((item) => item.videoId !== videoId),
        {
            videoId,
            filename: file.name,
            progress: 0,
            status: 'uploading',
        },
    ];

    notify();

    try {
        await new Promise<void>((resolve, reject) => {
            const csrfToken =
                document.querySelector<HTMLMetaElement>(
                    'meta[name="csrf-token"]',
                )?.content ?? '';

            const resumable = new Resumable({
                target: route('master.video.upload', videoId),
                chunkSize: 1 * 1024 * 1024,
                forceChunkSize: true,
                simultaneousUploads: 1,
                testChunks: false,
                maxChunkRetries: 5,
                chunkRetryInterval: 2000,
                fileType: ['mp4', 'mov', 'webm'],
                query: {
                    _token: csrfToken,
                    duration: String(duration),
                },
            });

            if (!resumable.support) {
                reject(new Error('Browser tidak mendukung resumable upload.'));
                return;
            }

            resumable.on('fileAdded', () => {
                resumable.upload();
            });

            resumable.on('fileProgress', (resumableFile) => {
                update({
                    progress: Math.round(resumableFile.progress(false) * 100),
                });
            });

            resumable.on('fileSuccess', () => {
                update({
                    progress: 100,
                    status: 'completed',
                });

                resolve();
            });

            resumable.on('fileError', (resumableFile, message) => {
                reject(new Error(String(message)));
            });

            resumable.addFile(file);
        });
    } catch (error) {
        console.error('Video upload gagal:', error);
        update({ status: 'failed' });
    }
}

export function getVideoUploads() {
    return [...uploads];
}
