import React, {useState} from "react";
import {MovieErrors} from "@/types/errors";
import {MovieFormSchema} from "@/libs/validation";

export type MovieFormValues = {
    title: string;
    director: string;
    release: number;
    story?: string;
    subStory?: string;
    posterUrl: string;
}

const emptyValues: MovieFormValues = {
    title: "",
    director: "",
    release: 0,
    story: "",
    subStory: "",
    posterUrl: "",
}

export function useMovieValidation(initial?: Partial<MovieFormValues>) {
    const [values, setValues] = useState<MovieFormValues>({
        ...emptyValues, ...initial
    });
    const [movieErrors, setMovieErrors] = useState<MovieErrors>({});

    function validateField(name: keyof MovieFormValues, value: string) {
        const shape = MovieFormSchema.shape;
        const schemaForField = shape[name as keyof typeof shape];
        if (!schemaForField) return;

        const result = schemaForField.safeParse(value);

        setMovieErrors((prev) => ({
            ...prev,
            [name]: result.success ? undefined : result.error.issues[0]?.message ?? "값을 다시 확인해주세요.",
        }))
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const {name, value} = e.target;
        const newValues = {...values, [name]: value};

        setValues(newValues);
        validateField(name as keyof MovieFormValues, value);
    }

    function handleSubmit(e: React.FormEvent<HTMLInputElement | HTMLFormElement>) {
        const parseResult = MovieFormSchema.safeParse({
            title: values.title,
            director: values.director,
            release: values.release
        });

        const newErrors: MovieErrors = {...movieErrors};

        if (!parseResult.success) {
            const fieldErrors = parseResult.error.flatten().fieldErrors;
            if (fieldErrors.title?.[0]) newErrors.title = fieldErrors.title[0];
            if (fieldErrors.release?.[0]) newErrors.release = fieldErrors.release[0];
            if (fieldErrors.director?.[0]) newErrors.director = fieldErrors.director[0];
        }

        if (!parseResult.success) {
            e.preventDefault();
            setMovieErrors(newErrors);
            return;
        }
    }

    const getClientError = (field: keyof MovieErrors) => movieErrors[field];

    return {
        values, handleChange, handleSubmit, getClientError
    }
}