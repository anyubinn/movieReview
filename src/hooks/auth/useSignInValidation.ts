import React, {useState} from "react";
import {SignInErrors} from "@/types/errors";
import {SignInFormSchema} from "@/libs/validation";

export type SignInFormValues = {
    email: string;
    password: string;
}

const initialValues: SignInFormValues = {
    email: "",
    password: "",
}

export function useSignInValidation() {
    const [values, setValues] = useState<SignInFormValues>(initialValues);
    const [signInErrors, setSignInErrors] = useState<SignInErrors>({});

    function validateField(name: keyof SignInFormValues, value: string) {
        const shape = SignInFormSchema.shape;
        const schemaForField = shape[name as keyof typeof shape];
        if (!schemaForField) return;

        const result = schemaForField.safeParse(value);

        setSignInErrors((prev) => ({
            ...prev,
            [name]: result.success ? undefined : result.error.issues[0]?.message ?? "값을 다시 확인해주세요.",
        }))
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const {name, value} = e.target;
        const newValues = {...values, [name]: value};

        setValues(newValues);
        validateField(name as keyof SignInFormValues, value);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        const parseResult = SignInFormSchema.safeParse({
            email: values.email,
            password: values.password
        });

        const newErrors: SignInErrors = {...signInErrors};

        if (!parseResult.success) {
            const fieldErrors = parseResult.error.flatten().fieldErrors;
            if (fieldErrors.email?.[0]) newErrors.email = fieldErrors.email[0];
            if (fieldErrors.password?.[0]) newErrors.password = fieldErrors.password[0];
        }

        if (!parseResult.success) {
            e.preventDefault();
            setSignInErrors(newErrors);
            return;
        }
    }

    function getClientError(field: keyof SignInErrors) {
        return signInErrors[field];
    }

    return {
        values, handleChange, handleSubmit, getClientError
    }
}