import { useEffect, useState } from 'react';
import { subscribeVideoUploads, type VideoUpload } from '@/lib/ajax';

export default function VideoUploadToast() {
    const [uploads, setUploads] = useState<VideoUpload[]>([]);
    const [fading, setFading] = useState<number[]>([]);

    useEffect(() => {
        return subscribeVideoUploads((items) => {
            setUploads([...items]);
        });
    }, []);

    useEffect(() => {
        uploads.forEach((upload) => {
            if (
                upload.status !== 'completed' ||
                fading.includes(upload.videoId)
            ) {
                return;
            }

            const videoId = upload.videoId;

            const timer = setTimeout(() => {
                setFading((current) => [...current, videoId]);

                setTimeout(() => {
                    setUploads((current) =>
                        current.filter((item) => item.videoId !== videoId),
                    );
                }, 500);
            }, 3000);

            return () => clearTimeout(timer);
        });
    }, [uploads, fading]);

    return (
        <section
            className="position-fixed bottom-0 end-0 p-3"
            style={{
                zIndex: 1090,
                width: '360px',
                maxWidth: '100%',
                pointerEvents: 'none',
            }}
        >
            {uploads.map((upload) => (
                <div
                    key={upload.videoId}
                    className={`card shadow mb-2 ${
                        fading.includes(upload.videoId)
                            ? 'upload-fade-out'
                            : 'upload-fade-in'
                    }`}
                >
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <strong className="text-truncate">
                                {upload.filename}
                            </strong>
                            <span className="small ms-2">
                                {upload.progress}%
                            </span>
                        </div>

                        <div className="progress" style={{ height: '6px' }}>
                            <div
                                className={`progress-bar ${
                                    upload.status === 'failed'
                                        ? 'bg-danger'
                                        : upload.status === 'completed'
                                          ? 'bg-success'
                                          : ''
                                }`}
                                style={{ width: `${upload.progress}%` }}
                            />
                        </div>

                        <div className="small text-muted mt-2">
                            {upload.status === 'uploading' &&
                                'Sedang mengunggah...'}
                            {upload.status === 'completed' && 'Upload selesai'}
                            {upload.status === 'failed' && 'Upload gagal'}
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}
