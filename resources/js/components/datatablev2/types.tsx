import React from 'react';

export interface Tlink {
    rname: string;
    only?: string[];
}

export interface Heading {
    head: string;
}

export interface TheadCol {
    key: string | number;
    value: any;
}

export interface TbodyCol {
    value: Record<string, string | number | boolean | null>;
}

export interface FooterTab {
    current_page: number;
    last_page: number;
    from: number | null;
    total: number;
    next_page: string;
    before_page: string;
}

export interface SearchCol {
    col: string;
    label: string;
    type: string;
    data?: Record<string, string | number>;
    styling: string;
}

export interface Options {
    excelImport: boolean;
    excelExport: boolean;
    bulkDelete: boolean;
    inputRanged: boolean;
    formModal: boolean;
    modalSize?: string;
}

export interface Datatable {
    link: Tlink;
    heading: Heading;
    theadcol: TheadCol[];
    tbodycol: TbodyCol[];
    footer: FooterTab;
    options?: Options[];
    search?: SearchCol[];
    formModal?: React.ReactNode;
}
