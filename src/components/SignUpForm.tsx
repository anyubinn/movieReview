'use client'

import Link from "next/link";
import { signUp } from "@/actions/auth";
import {useRouter} from "next/navigation";
import styles from "@/styles/Form.module.css";
import { SignUpErrors } from "@/types/errors";
import React, {useActionState, useRef} from "react";
import { SignUpFormState } from "@/libs/validation";
import {useConfirm} from "@/hooks/modal/useConfirm";
import {ConfirmModal} from "@/components/ConfirmModal";
import {useSignUpValidation} from "@/hooks/auth/useSignUpValidation";

const initialState: SignUpFormState = { errors: {} };

export default function SignUpForm() {
    const [state, formAction, pending] = useActionState<SignUpFormState, FormData>(
        signUp,
        initialState
    );

    const {values, handleChange, handleSubmit, getClientError} = useSignUpValidation();

    const getError = (field: keyof SignUpErrors) => {
        if (getClientError(field)) return getClientError(field);
        if (state?.errors && state.errors[field]) return state.errors[field];
        return undefined;
    }

    const formRef = useRef<HTMLFormElement | null>(null);
    const router = useRouter();

    const submitConfirm = useConfirm(() => {
        formRef.current?.requestSubmit();
    })

    const cancelConfirm = useConfirm(() => {
        router.back();
    })

    return (
        <div>
            <form ref={formRef} name="sign_up_form" id="sign_up_form" className={styles.form} action={formAction}
                  onSubmit={handleSubmit} onKeyDown={submitConfirm.blockEnterSubmit}>
                <h1>회원가입</h1>
                <div className={styles.formOption}>
                    <label htmlFor="email">이메일</label>
                    <input
                        type="email"
                        name="email"
                        className={styles.input}
                        value={values.email}
                        onChange={handleChange}
                    />
                    {getError("email") && <p className={styles.errorMsg}>{getError("email")}</p>}
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="name">이름</label>
                    <input
                        type="text"
                        name="name"
                        className={styles.input}
                        value={values.name}
                        onChange={handleChange}
                    />
                    {getError("name") && <p className={styles.errorMsg}>{getError("name")}</p>}
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="nickname">닉네임</label>
                    <input
                        type="text"
                        name="nickname"
                        className={styles.input}
                        value={values.nickname}
                        onChange={handleChange}
                    />
                    {getError("nickname") && <p className={styles.errorMsg}>{getError("nickname")}</p>}
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="birthday">생일</label>
                    <input
                        type="date"
                        name="birthday"
                        className={styles.input}
                        value={values.birthday}
                        onChange={handleChange}
                    />
                    {getError("birthday") && <p className={styles.errorMsg}>{getError("birthday")}</p>}
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="password">비밀번호</label>
                    <input
                        type="password"
                        name="password"
                        className={styles.input}
                        value={values.password}
                        onChange={handleChange}
                    />
                    {getError("password") && <p className={styles.errorMsg}>{getError("password")}</p>}
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="checkPassword">비밀번호 확인</label>
                    <input
                        type="password"
                        name="checkPassword"
                        className={styles.input}
                        value={values.checkPassword}
                        onChange={handleChange}
                    />
                    {getError("checkPassword") && <p className={styles.errorMsg}>{getError("checkPassword")}</p>}
                </div>
                <p aria-live="polite">{state?.message}</p>
                <div className={styles.buttonDiv}>
                    <button type="button" onClick={submitConfirm.open} disabled={pending} className={styles.submitButton}>
                        회원가입
                    </button>
                    <button type="button" onClick={cancelConfirm.open} className={styles.cancelButton}>취소</button>
                </div>
                <Link href={"/signin"} className={styles.link}>이미 회원이신가요?</Link>
            </form>
            <ConfirmModal isOpen={submitConfirm.isOpen} title="회원가입" message="입력하신 정보로 회원가입을 진행하시겠습니까? 로그인 페이지로 이동합니다."
                          confirmText="회원가입" cancelText="취소" onConfirm={submitConfirm.handleConfirm}
                          onCancel={submitConfirm.handleCancel}/>
            <ConfirmModal isOpen={cancelConfirm.isOpen} title="회원가입 취소" message="회원가입을 취소하고 이전 페이지로 돌아가시겠습니까?" confirmText="확인" cancelText="취소" onConfirm={cancelConfirm.handleConfirm} onCancel={cancelConfirm.handleCancel} />
        </div>
    );
}
