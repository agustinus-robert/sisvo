import { useState, useEffect } from 'react';
import { ChangeEvent } from '@/lib/types/form';
import { upsertData } from '@/lib/ajax';
import { generateSlug, generateCode } from '@/lib/utils';
import { setFormReset, setVideoUpload } from '@/lib/ajax-callbacks';
import Basic from '@/lib/image-upload';
import VideoUpload from '@/lib/video-upload';

interface Status {
    name: string;
    value: number;
}

interface Category {
    name: string;
    value: number;
}

interface Props {
    video?: {
        id?: number;
        title: string;
        slug: string;
        description: string;
        thumbnail?: string;
        video_path: string;
        duration: number;
        status: number;
    };
    status: Status[];
    categories: Category[];
}

export default function VideoForm({ video, categories, status }: Props) {
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [cpinner, setSpinner] = useState<Boolean>(false);
    const [form, setForm] = useState<Record<string, any>>({});
    const [progress, setProgress] = useState<Number>(0);

    useEffect(() => {
        let initialForm: Record<string, any> = {};

        if (video) {
            initialForm = {
                id: String(video.id),
                title: video.title,
                slug: video.slug,
                description: video.description,
                thumbnail: null,
                video: null,
                video_path: video.video_path,
                duration: video.duration,
                status: video.status,
            };
        } else {
            initialForm = {
                code: generateCode(),
                thumbnail: null,
                video: null,
            };
        }

        setForm(initialForm);

        setFormReset(() => {
            setForm({});
            setErrors({});
        });

        return () => {
            setFormReset(null);
        };
    }, [video]);

    function handleChange(e: ChangeEvent) {
        const name = e.target.name;
        const value = e.target.value;

        const updatedForm = {
            ...form,
            [name]: value,
        };

        const updatedError = {
            ...errors,
            [name]: '',
        };

        if (name === 'title') {
            updatedForm.slug = generateSlug(value);
        }

        setForm(updatedForm);
        setErrors(updatedError);
    }

    function handleFileChange(name: string, file: File | null) {
        setForm({
            ...form,
            [name]: file,
        });

        setErrors({
            ...errors,
            [name]: '',
        });
    }

    function handleSubmit(e: ChangeEvent) {
        e.preventDefault();

        const { video: videoFile, video_path, ...data } = form;

        setVideoUpload(
            videoFile instanceof File
                ? {
                      videoId: form.id ? Number(form.id) : undefined,
                      file: videoFile,
                      duration: Number(form.duration ?? 0),
                  }
                : null,
        );

        upsertData({
            routeName: form.id ? 'master.video.update' : 'master.video.store',
            params: { video: form.id },
            method: form.id ? 'put' : 'post',
            data,
            setSpinner,
            setProgress,
            setErrors,
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="row g-3">
                <div className="col-12">
                    <label className="form-label fw-semibold">Judul</label>
                    <input
                        className="form-control"
                        type="text"
                        name="title"
                        onChange={handleChange}
                        value={form.title ?? ''}
                    />

                    {errors.title && (
                        <div className="text-danger small mt-1">
                            {errors.title}
                        </div>
                    )}
                </div>

                <div className="col-12">
                    <label className="form-label fw-semibold">Slug</label>
                    <input
                        disabled
                        className="form-control"
                        type="text"
                        name="slug"
                        value={form.slug ?? ''}
                    />

                    {errors.slug && (
                        <div className="text-danger small mt-1">
                            {errors.slug}
                        </div>
                    )}
                </div>

                <div className="col-12">
                    <label className="form-label fw-semibold">Thumbnail</label>

                    <Basic
                        value={
                            form.thumbnail instanceof File
                                ? form.thumbnail
                                : null
                        }
                        initialPreview={
                            video?.thumbnail
                                ? `/media/${video.thumbnail}`
                                : null
                        }
                        onChange={(file) => handleFileChange('thumbnail', file)}
                    />

                    {errors.thumbnail && (
                        <div className="text-danger small mt-1">
                            {errors.thumbnail}
                        </div>
                    )}
                </div>

                <div className="col-12">
                    <label className="form-label fw-semibold">Video</label>

                    <VideoUpload
                        value={form.video instanceof File ? form.video : null}
                        initialPreview={
                            video?.video_path
                                ? `/media/${video.video_path}`
                                : null
                        }
                        onChange={(file) => handleFileChange('video', file)}
                        onDurationChange={(duration) =>
                            setForm((prev) => ({
                                ...prev,
                                duration,
                            }))
                        }
                    />

                    {errors.video_path && (
                        <div className="text-danger small mt-1">
                            {errors.video_path}
                        </div>
                    )}
                </div>

                <div className="row mt-2 col-12">
                    <div className="col-4">
                        <label className="form-label fw-semibold">
                            Kategori
                        </label>

                        <select
                            className="form-select"
                            name="category_id"
                            onChange={handleChange}
                            value={form.category_id ?? ''}
                        >
                            <option value="">Pilih Kategori</option>

                            {categories.map((category) => (
                                <option
                                    key={category.value}
                                    value={category.value}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        {errors.category_id && (
                            <div className="text-danger small mt-1">
                                {errors.category_id}
                            </div>
                        )}
                    </div>

                    <div className="col-4">
                        <label className="form-label fw-semibold">Status</label>

                        <select
                            className="form-select"
                            name="status"
                            onChange={handleChange}
                            value={form.status ?? ''}
                        >
                            <option value="">Pilih Status</option>

                            {status.map((stt) => (
                                <option key={stt.value} value={stt.value}>
                                    {stt.name}
                                </option>
                            ))}
                        </select>

                        {errors.status && (
                            <div className="text-danger small mt-1">
                                {errors.status}
                            </div>
                        )}
                    </div>

                    <div className="col-4">
                        <label className="form-label fw-semibold">Durasi</label>

                        <input
                            type="text"
                            className="form-control"
                            disabled
                            value={
                                form.duration
                                    ? `${Math.floor(form.duration / 60)} menit ${form.duration % 60} detik`
                                    : ''
                            }
                        />
                    </div>
                </div>

                <div className="col-12">
                    <label className="form-label fw-semibold">Deskripsi</label>

                    <textarea
                        className="form-control"
                        name="description"
                        onChange={handleChange}
                        value={form.description ?? ''}
                    />

                    {errors.description && (
                        <div className="text-danger small mt-1">
                            {errors.description}
                        </div>
                    )}
                </div>

                <div className="col-12">
                    <button className="btn btn-primary" type="submit">
                        Simpan
                    </button>
                </div>
            </div>
        </form>
    );
}
