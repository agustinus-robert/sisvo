import { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

interface Props {
    value?: File | null;
    initialPreview?: string | null;
    onChange: (file: File | null) => void;
    onDurationChange?: (duration: number) => void;
}

export default function VideoUpload({
    value,
    initialPreview,
    onChange,
    onDurationChange,
}: Props) {
    const [preview, setPreview] = useState<string | null>(
        initialPreview ?? null,
    );

    useEffect(() => {
        if (!value) {
            setPreview(initialPreview ?? null);
            return;
        }

        const url = URL.createObjectURL(value);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [value, initialPreview]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'video/mp4': ['.mp4'],
            'video/webm': ['.webm'],
            'video/ogg': ['.ogv'],
        },
        maxFiles: 1,
        maxSize: 500 * 1024 * 1024,
        onDrop: (files) => onChange(files[0] ?? null),
    });

    return (
        <div>
            {!preview ? (
                <div
                    {...getRootProps({
                        className: `border border-2 border-dashed rounded p-5 text-center ${
                            isDragActive ? 'border-primary bg-light' : ''
                        }`,
                    })}
                    style={{ cursor: 'pointer' }}
                >
                    <input {...getInputProps()} />

                    <i className="bi bi-cloud-arrow-up fs-1 text-secondary"></i>

                    <p className="mb-1">
                        {isDragActive
                            ? 'Lepaskan video di sini'
                            : 'Drag & drop video atau klik untuk memilih'}
                    </p>

                    <small className="text-muted">
                        MP4, WEBM, OGV (Maksimal 500 MB)
                    </small>
                </div>
            ) : (
                <div className="rounded p-3 border text-center">
                    <video
                        src={preview}
                        controls
                        className="w-100 rounded mb-3"
                        style={{
                            maxHeight: '300px',
                            backgroundColor: '#000',
                        }}
                        onLoadedMetadata={(e) => {
                            const duration = Math.floor(
                                e.currentTarget.duration,
                            );

                            onDurationChange?.(duration);
                        }}
                    />

                    <div className="small text-muted mb-2">
                        {value?.name ?? 'Video saat ini'}
                    </div>

                    <div className="d-flex justify-content-center gap-2">
                        <div
                            {...getRootProps({
                                className: 'btn btn-primary btn-sm',
                            })}
                        >
                            <input {...getInputProps()} />
                            Ganti video
                        </div>

                        <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onChange(null)}
                        >
                            <i className="bi bi-trash"></i> Hapus pilihan baru
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
