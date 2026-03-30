import React, {useState} from "react";
import {SignUpErrors} from "@/types/errors";
import {SignUpFormSchema} from "@/libs/validation";

export type SignUpFormValues = {
    email: string;
    name: string;
    nickname: string;
    birthday: string;
    password: string;
    checkPassword: string;
}

const initialValues: SignUpFormValues = {
    email: "",
    name: "",
    nickname: "",
    birthday: "",
    password: "",
    checkPassword: "",
};

export function useSignUpValidation() {
    const [values, setValues] = useState<SignUpFormValues>(initialValues);
    const [signUpErrors, setSignUpErrors] = useState<SignUpErrors>({});

    function validateField(name: keyof SignUpFormValues, value: string, allValues: SignUpFormValues) {
        if (name === "checkPassword") {
            if (!value) {
                setSignUpErrors((prev) => ({
                    ...prev,
                    checkPassword: "비밀번호 확인을 입력하세요.",
                }));
            } else if (value !== allValues.password) {
                setSignUpErrors((prev) => ({
                    ...prev,
                    checkPassword: "비밀번호가 일치하지 않습니다.",
                }));
            } else {
                setSignUpErrors((prev) => ({...prev, checkPassword: undefined}));
            }
            return;
        }

        const shape = SignUpFormSchema.shape;
        const schemaForField = shape[name as keyof typeof shape];
        if (!schemaForField) return;

        const result = schemaForField.safeParse(value);

        setSignUpErrors((prev) => ({
            ...prev,
            [name]: result.success ? undefined : result.error.issues[0]?.message ?? "값을 다시 확인해주세요.",
        }));
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const {name, value} = e.target;
        const newValues = {...values, [name]: value};

        setValues(newValues);
        validateField(name as keyof SignUpFormValues, value, newValues);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        const parseResult = SignUpFormSchema.safeParse({
            email: values.email,
            name: values.name,
            nickname: values.nickname,
            birthday: values.birthday,
            password: values.password,
        });

        const newErrors: SignUpErrors = {...signUpErrors};

        if (!parseResult.success) {
            const fieldErrors = parseResult.error.flatten().fieldErrors;
            if (fieldErrors.email?.[0]) newErrors.email = fieldErrors.email[0];
            if (fieldErrors.name?.[0]) newErrors.name = fieldErrors.name[0];
            if (fieldErrors.nickname?.[0]) newErrors.nickname = fieldErrors.nickname[0];
            if (fieldErrors.birthday?.[0]) newErrors.birthday = fieldErrors.birthday[0];
            if (fieldErrors.password?.[0]) newErrors.password = fieldErrors.password[0];
        }

        if (!values.checkPassword) {
            newErrors.checkPassword = "비밀번호 확인을 입력하세요.";
        } else if (values.checkPassword !== values.password) {
            newErrors.checkPassword = "비밀번호가 일치하지 않습니다.";
        }

        if (!parseResult.success || newErrors.checkPassword) {
            e.preventDefault();
            setSignUpErrors(newErrors);
            return;
        }
    }

    const getClientError = (field: keyof SignUpErrors) => signUpErrors[field];

    return {
        values, handleChange, handleSubmit, getClientError
    }
}