import { useEffect } from 'react';
import Datatable2 from '@/components/datatablev2/table';
import CategoryForm from './form';

interface Category {
    value: {
        id: number;
        slug: string;
        name: string;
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
    categories: Category[];
    pagination: PagePagination;
    category?: {
        id?: number;
        code: string;
        name: string;
        slug: string;
        file: string;
        description: string;
        parent_id: number;
    };
}

export default function Index({ categories, pagination, category }: GetAll) {
    console.log(categories);
    let header = [
        { key: 'no', value: 'No' },
        { key: 'name', value: 'Nama Kategori' },
        { key: 'slug', value: 'Slug' },
        { key: 'id', value: 'Action' },
    ];

    let searchCol = [
        {
            col: 'name',
            label: 'Cari Nama Kategori',
            type: 'text',
            styling: 'col-md-4',
            placeholder: 'Isikan Kategori',
        },
    ];

    let options = [
        {
            bulkDelete: true,
            excelExport: false,
            excelImport: false,
            inputRanged: true,
            formModal: true,
        },
    ];

    return (
        <Datatable2
            link={{ rname: 'master.category' }}
            heading={{ head: 'Kategori' }}
            theadcol={header}
            tbodycol={categories}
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
            formModal={<CategoryForm category={category} />}
        />
    );
}
