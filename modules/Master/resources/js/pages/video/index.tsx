import { useEffect } from 'react';
import Datatable2 from '@/components/datatablev2/table';
import VideoForm from './form';

interface Status {
    name: string;
    value: number;
}

interface Category {
    name: string;
    value: number;
}

interface Video {
    value: {
        id: number;
        title: string;
        slug: string;
        duration: number;
        status: number;
    };
}

interface PagePagination {
    current_page: number;
    last_page: number;
    from: number;
    total: number;
    next_page: string;
    before_page: string;
}

interface GetAll {
    videos: Video[];
    pagination: PagePagination;
    video?: {
        id?: number;
        title: string;
        slug: string;
        description: string;
        thumbnail: string;
        video_path: string;
        duration: number;
        status: number;
    };
    categories: Category[];
    status: Status[];
}

export default function Index({
    videos,
    pagination,
    video,
    categories,
    status,
}: GetAll) {
    let header = [
        { key: 'no', value: 'No' },
        { key: 'title', value: 'Judul Video' },
        { key: 'slug', value: 'Slug' },
        { key: 'duration', value: 'Durasi Video' },
        { key: 'status', value: 'Status Video' },
        { key: 'id', value: 'Action' },
    ];

    let searchCol = [
        {
            col: 'title',
            label: 'Cari Judul video',
            type: 'text',
            styling: 'col-md-4',
            placeholder: 'Isikan Judul',
        },
    ];

    let options = [
        {
            bulkDelete: true,
            excelExport: false,
            excelImport: false,
            inputRanged: true,
            formModal: true,
            modalSize: 'modal-xl',
        },
    ];

    return (
        <Datatable2
            link={{ rname: 'master.video' }}
            heading={{ head: 'Video' }}
            theadcol={header}
            tbodycol={videos}
            footer={{
                current_page: pagination.current_page,
                last_page: pagination.last_page,
                from: pagination.from,
                total: pagination.total,
                next_page: pagination.next_page,
                before_page: pagination.before_page,
            }}
            search={searchCol}
            options={options}
            formModal={
                <VideoForm
                    video={video}
                    categories={categories}
                    status={status}
                />
            }
        />
    );
}
