import type { ChangeEvent as ReactChangeEvent, SyntheticEvent } from 'react';

export type ChangeEvent = ReactChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | HTMLFormElement
>;

export type FormElement = SyntheticEvent<HTMLFormElement>;
