import React, { useState, useEffect } from 'react';
import type { Datatable } from './types';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import type { ChangeEvent, FormElement } from '@/lib/types/form';
import { getData, deleteData } from '@/lib/ajax';
import { router } from '@inertiajs/react';
import { toast } from 'sonner';

import {
    Pencil,
    Trash,
    Download,
    Upload,
    Plus,
    Search,
    RefreshCcw,
} from 'lucide-react';

export default function Datatable2({
    link,
    heading,
    theadcol,
    tbodycol,
    footer,
    search,
    options,
    formModal,
}: Datatable) {
    const [form, setForm] = useState<Record<string, string>>({});
    const [bulkDeletes, setBulkDeletes] = useState<number[]>([]);
    const [spinner, setSpinner] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        const modalElement = document.getElementById('dynamicModal');

        if (!modalElement) return;

        function handleModalHidden() {
            const params = new URLSearchParams(window.location.search);

            if (params.has('modal')) {
                params.delete('modal');
                params.delete('id');

                router.get(
                    route(`${link.rname}.index`),
                    Object.fromEntries(params.entries()),
                    {
                        preserveState: true,
                        preserveScroll: true,
                        replace: true,
                    },
                );
            }
        }

        modalElement.addEventListener('hidden.bs.modal', handleModalHidden);

        return () => {
            modalElement.removeEventListener(
                'hidden.bs.modal',
                handleModalHidden,
            );
        };
    }, [link.rname]);

    function handleChange(e: ChangeEvent) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    function handleBulkDeletion(e: ChangeEvent) {
        const id = Number(e.target.value);

        setBulkDeletes((prev) =>
            (e.target as HTMLInputElement).checked
                ? [...prev, id]
                : prev.filter((value) => value !== id),
        );
    }

    function deleteOne(id: number) {
        if (confirm('Apakah anda yakin ingin menghapus data ini?')) {
            deleteData({
                routeName: `${String(link.rname)}.destroy`,
                params: { id: id },
                setSpinner,
            });
        }
    }

    function select(
        label: string,
        attr: string,
        data: Record<string, string | number> = {},
        col: string = 'col-md-3',
    ) {
        return (
            <div className={col}>
                <label className="form-label small fw-semibold">{label}</label>
                <select
                    name={attr}
                    className="form-select"
                    value={form[attr] ?? ''}
                    onChange={handleChange}
                >
                    <option value="">Pilih {label}</option>

                    {Object.entries(data).map(function ([key, value]) {
                        return (
                            <option key={key} value={key}>
                                {value}
                            </option>
                        );
                    })}
                </select>
            </div>
        );
    }

    function inputer(
        label: string,
        attr: string,
        col?: string,
        placeholder?: string,
    ) {
        return (
            <div className={col}>
                <label className="form-label small fw-semibold">{label}</label>
                <input
                    type="text"
                    className="form-control"
                    placeholder={placeholder}
                    name={attr}
                    value={form[attr] ?? ''}
                    onChange={handleChange}
                />
            </div>
        );
    }

    function checkbox(label: string, attr: number, col?: string) {
        return (
            <div className={col}>
                {label && (
                    <label className="form-label small fw-semibold">
                        {label}
                    </label>
                )}

                <input
                    type="checkbox"
                    className="form-check"
                    value={attr ?? 0}
                    onChange={handleBulkDeletion}
                />
            </div>
        );
    }

    function date(label: string, attr: string, col?: string) {
        return (
            <div className={col}>
                <label className="form-label small fw-semibold">{label}</label>
                <input
                    className="form-control"
                    type="date"
                    name={attr}
                    value={form[attr]}
                    onChange={handleChange}
                />
            </div>
        );
    }

    function handleSubmit(e: FormElement) {
        e.preventDefault();

        const cleanForm = Object.fromEntries(
            Object.entries(form).filter(function ([key, value]) {
                return String(value).trim() !== '';
            }),
        );

        getData({
            routeName: `${String(link.rname)}.index`,
            data: cleanForm,
            setSpinner,
            setErrors,
        });
    }

    function handleBulkDelete(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        if (bulkDeletes.length == 0) {
            toast.error('Harap pilih data yang akan dihapus');
            return;
        } else {
            if (
                confirm(
                    'apakah anda yakin inigin menghapus data yang terpilih?',
                )
            ) {
                deleteData({
                    routeName: `${String(link.rname)}.bulk-destroy`,
                    params: { ids: bulkDeletes },
                    setSpinner,
                });
            }
        }
    }

    return (
        <div className="container-fluid py-3">
            <div
                className="modal fade"
                id="dynamicModal"
                tabIndex={-1}
                aria-labelledby="dynamicModalLabel"
                aria-hidden="true"
            >
                <div
                    className={`modal-dialog ${options?.[0]?.modalSize} modal-dialog-centered`}
                >
                    <div className="modal-content shadow border-0">
                        <div className="modal-header bg-dark text-white">
                            <h5
                                className="modal-title fw-semibold"
                                id="dynamicModalLabel"
                            >
                                {heading.head} Form
                            </h5>

                            <button
                                onClick={() => {
                                    const params = new URLSearchParams(
                                        window.location.search,
                                    );

                                    params.delete('modal');
                                    params.delete('id');

                                    router.get(
                                        route(`${link.rname}.index`),
                                        Object.fromEntries(params.entries()),
                                        {
                                            preserveState: true,
                                            preserveScroll: true,
                                        },
                                    );
                                }}
                                type="button"
                                className="btn-close bg-white text-white"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            />
                        </div>

                        <div className="modal-body p-4">{formModal}</div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm rounded-3 border-0">
                <div className="card-header bg-dark border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-semibold text-white">
                        Daftar {heading?.head}
                    </h5>

                    <div className="d-flex align-items-center gap-2">
                        {route().has(link.rname + '.export') &&
                            options?.[0]?.excelExport == true && (
                                <Link
                                    href={route(link.rname + '.export')}
                                    className="btn btn-outline-success btn-sm"
                                >
                                    <Download size={16} className="me-2" />
                                    Export
                                </Link>
                            )}

                        {route().has(link.rname + '.import') &&
                            options?.[0]?.excelImport == true && (
                                <Link
                                    href={route(link.rname + '.import')}
                                    className="btn btn-outline-secondary btn-sm"
                                >
                                    <Upload size={16} className="me-2" />
                                    Import
                                </Link>
                            )}

                        {((options?.[0]?.excelImport &&
                            route().has(link.rname + '.import')) ||
                            (options?.[0]?.excelExport &&
                                route().has(link.rname + '.export'))) && (
                            <div className="vr mx-2"></div>
                        )}

                        {options?.[0]?.formModal === true ? (
                            <button
                                onClick={() => {
                                    router.get(
                                        route(`${link.rname}.index`) +
                                            window.location.search,
                                        { modal: 'create' },
                                        {
                                            preserveState: true,
                                        },
                                    );
                                }}
                                type="button"
                                data-bs-toggle="modal"
                                data-bs-target="#dynamicModal"
                                className="btn btn-primary btn-sm"
                            >
                                <Plus size={16} className="me-2" />
                                Tambah
                            </button>
                        ) : (
                            <Link
                                href={route(`${link.rname}.create`)}
                                className="btn btn-primary btn-sm"
                            >
                                <Plus size={16} className="me-2" />
                                Tambah
                            </Link>
                        )}
                    </div>
                </div>

                <div className="card-body p-0">
                    {search && search.length > 0 && (
                        <form onSubmit={handleSubmit}>
                            <div className="bg-light p-3 mb-3 border">
                                <div className="row g-3 align-items-end">
                                    {options &&
                                        options[0].inputRanged == true && (
                                            <React.Fragment>
                                                {date(
                                                    'Tanggal Awal',
                                                    'start_date',
                                                    'col-md-6',
                                                )}
                                                {date(
                                                    'Tanggal Akhir',
                                                    'end_date',
                                                    'col-md-6',
                                                )}
                                            </React.Fragment>
                                        )}
                                    {search?.map(function (value, index) {
                                        return (
                                            <React.Fragment key={index}>
                                                {value?.type == 'text'
                                                    ? inputer(
                                                          value.label,
                                                          value.col,
                                                          value.styling,
                                                          'Cari Nama',
                                                      )
                                                    : value?.type == 'select'
                                                      ? select(
                                                            value.label,
                                                            value.col,
                                                            value.data,
                                                            value.styling,
                                                        )
                                                      : date(
                                                            value.label,
                                                            value.col,
                                                            value.styling,
                                                        )}
                                            </React.Fragment>
                                        );
                                    })}

                                    <div className="col-md-2">
                                        <div className="d-flex gap-2">
                                            <button
                                                type="submit"
                                                className="btn btn-primary flex-fill"
                                            >
                                                <Search
                                                    className="me-2"
                                                    size={18}
                                                />
                                                Filter
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setForm({});
                                                    getData({
                                                        routeName: `${link.rname}.index`,
                                                        data: {},
                                                        setSpinner,
                                                        setErrors,
                                                    });
                                                }}
                                                className="btn btn-outline-secondary"
                                            >
                                                <RefreshCcw size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    )}

                    <div className="table-responsive border">
                        <table className="table-hover mb-0 table align-middle">
                            <thead className="table-light">
                                <tr>
                                    {options?.[0]?.bulkDelete === true && (
                                        <th
                                            className="px-2 py-3 text-center text-nowrap"
                                            style={{ width: '20px' }}
                                        >
                                            <button
                                                type="button"
                                                className="btn btn-danger btn-sm"
                                                onClick={handleBulkDelete}
                                            >
                                                <Trash size={16} />
                                            </button>
                                        </th>
                                    )}

                                    {theadcol?.map(function (col, idx) {
                                        return (
                                            <th
                                                key={idx}
                                                className="px-4 py-3 text-secondary small fw-semibold text-nowrap"
                                            >
                                                {col.value}
                                            </th>
                                        );
                                    })}
                                </tr>
                            </thead>

                            <tbody>
                                {tbodycol && tbodycol.length > 0 ? (
                                    tbodycol.map(function (row, index) {
                                        return (
                                            <tr key={index}>
                                                {options?.[0]?.bulkDelete ===
                                                    true && (
                                                    <td className="text-center align-middle">
                                                        <div className="d-flex justify-content-center align-items-center">
                                                            {checkbox(
                                                                '',

                                                                Number(
                                                                    row.value
                                                                        .id,
                                                                ),
                                                                '',
                                                            )}
                                                        </div>
                                                    </td>
                                                )}

                                                {theadcol?.map(function (col) {
                                                    return (
                                                        <td
                                                            key={col.key}
                                                            className="px-4 py-3 text-nowrap"
                                                        >
                                                            {String(col.key) ===
                                                            'id' ? (
                                                                <div className="d-flex gap-2">
                                                                    {options?.[0]
                                                                        ?.formModal ===
                                                                    true ? (
                                                                        <button
                                                                            type="button"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#dynamicModal"
                                                                            className="btn btn-outline-warning btn-sm"
                                                                            onClick={() => {
                                                                                const params =
                                                                                    new URLSearchParams(
                                                                                        window
                                                                                            .location
                                                                                            .search,
                                                                                    );

                                                                                params.delete(
                                                                                    'modal',
                                                                                );
                                                                                params.set(
                                                                                    'modal',
                                                                                    'edit',
                                                                                );
                                                                                params.set(
                                                                                    'id',
                                                                                    String(
                                                                                        row
                                                                                            .value
                                                                                            .id,
                                                                                    ),
                                                                                );

                                                                                router.get(
                                                                                    route(
                                                                                        `${link.rname}.index`,
                                                                                    ),
                                                                                    Object.fromEntries(
                                                                                        params.entries(),
                                                                                    ),
                                                                                    {
                                                                                        only: link.only,
                                                                                        preserveState: true,
                                                                                        preserveScroll: true,
                                                                                    },
                                                                                );
                                                                            }}
                                                                        >
                                                                            <Pencil
                                                                                className="me-2"
                                                                                size={
                                                                                    18
                                                                                }
                                                                            />
                                                                            Edit
                                                                        </button>
                                                                    ) : (
                                                                        <Link
                                                                            className="btn btn-outline-warning btn-sm"
                                                                            href={route(
                                                                                `${link.rname}.edit`,
                                                                                Number(
                                                                                    row
                                                                                        .value
                                                                                        .id,
                                                                                ),
                                                                            )}
                                                                        >
                                                                            <Pencil
                                                                                className="me-2"
                                                                                size={
                                                                                    18
                                                                                }
                                                                            />
                                                                            Edit
                                                                        </Link>
                                                                    )}

                                                                    <button
                                                                        onClick={() =>
                                                                            deleteOne(
                                                                                Number(
                                                                                    row
                                                                                        .value
                                                                                        .id,
                                                                                ),
                                                                            )
                                                                        }
                                                                        className="btn btn-outline-danger btn-sm"
                                                                    >
                                                                        <Trash
                                                                            className="me-2"
                                                                            size={
                                                                                18
                                                                            }
                                                                        />
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            ) : String(
                                                                  col.key,
                                                              ) !== 'no' ? (
                                                                row.value[
                                                                    col.key
                                                                ]
                                                            ) : footer.current_page ===
                                                              1 ? (
                                                                index + 1
                                                            ) : (
                                                                10 *
                                                                    footer.current_page +
                                                                (index - 10) +
                                                                1
                                                            )}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={
                                                options?.[0]?.bulkDelete == true
                                                    ? theadcol?.length + 1
                                                    : options?.[0]
                                                            ?.bulkDelete ==
                                                        false
                                                      ? theadcol?.length
                                                      : 1
                                            }
                                            className="py-5 text-center"
                                        >
                                            <div className="text-muted">
                                                <div className="mb-2">
                                                    <i className="bi bi-inbox fs-2"></i>
                                                </div>
                                                <div className="fw-medium">
                                                    Belum ada data
                                                </div>
                                                <small>
                                                    Data belum tersedia untuk
                                                    ditampilkan.
                                                </small>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card-footer bg-white border-top px-4 py-3">
                    <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">
                        <small className="text-muted">
                            Menampilkan {footer?.from ?? 0} dari{' '}
                            {footer?.total ?? 0} data
                        </small>

                        <div className="d-flex align-items-center gap-2">
                            <Link
                                href={footer?.before_page ?? '#'}
                                type="button"
                                className="btn btn-sm btn-outline-secondary rounded-2"
                                disabled={!footer || footer.current_page <= 1}
                            >
                                <i className="bi bi-chevron-left me-1"></i>
                                Previous
                            </Link>

                            <span className="small fw-semibold text-secondary px-2">
                                {footer?.current_page ?? 0} /{' '}
                                {footer?.last_page ?? 0}
                            </span>

                            <Link
                                href={footer?.next_page ?? '#'}
                                type="button"
                                className="btn btn-sm btn-outline-secondary rounded-2"
                                disabled={
                                    !footer ||
                                    footer.current_page >= footer.last_page
                                }
                            >
                                Next
                                <i className="bi bi-chevron-right ms-1"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
