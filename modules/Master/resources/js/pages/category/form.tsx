import { Modal } from 'bootstrap';
import { ChangeEvent } from '@/lib/types/form';
import { useState, useEffect } from 'react';
import { upsertData } from '@/lib/ajax';
import { generateSlug, generateCode } from '@/lib/utils';
import { setFormReset } from '@/lib/ajax-callbacks';
import Basic from '@/lib/image-upload';

interface Props {
    category?: {
        id?: number;
        name: string;
        slug: string;
        description: string;
    };
}

export default function CategoryForm({ category }: Props) {
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [cpinner, setSpinner] = useState<Boolean>(false);
    const [form, setForm] = useState<Record<string, any>>({});
    const [progress, setProgress] = useState<Number>(0);

    useEffect(() => {
        let initalForm: Record<string, any> = {};

        if (category) {
            initalForm = {
                id: String(category.id),
                name: category.name,
                slug: category.slug,
                description: category.description,
            };
        } else {
            initalForm = {
                code: generateCode(),
            };
        }

        setForm(initalForm);

        setFormReset(() => {
            setForm({
                code: generateCode(),
            });

            setErrors({});
        });
    }, [category]);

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

        if (name === 'name') {
            updatedForm.slug = generateSlug(value);
        }

        setForm(updatedForm);
        setErrors(updatedError);
    }

    function handleSubmit(e: ChangeEvent) {
        e.preventDefault();

        upsertData({
            routeName: form.id
                ? 'master.category.update'
                : 'master.category.store',
            params: { category: form.id },
            method: form.id ? 'put' : 'post',
            data: form,
            setSpinner,
            setProgress,
            setErrors,
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="row g-3">
                <div className="col-12">
                    <label className="form-label fw-semibold">Nama</label>
                    <input
                        className="form-control"
                        type="text"
                        name="name"
                        onChange={handleChange}
                        value={form.name ?? ''}
                    />

                    {errors.name && (
                        <div className="text-danger small mt-1">
                            {errors.name}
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
                        onChange={handleChange}
                        value={form.slug ?? ''}
                    />

                    {errors.slug && (
                        <div className="text-danger small mt-1">
                            {errors.slug}
                        </div>
                    )}
                </div>

                <div className="col-12">
                    <label className="form-label fw-semibold">Deskripsi</label>
                    <textarea
                        className="form-control"
                        name="description"
                        onChange={handleChange}
                        value={form.description ?? ''}
                    ></textarea>

                    {errors.description && (
                        <div className="text-danger small mt-1">
                            {errors.description}
                        </div>
                    )}
                </div>

                <button className="btn btn-primary" type="submit">
                    Simpan
                </button>
            </div>
        </form>
    );
}
