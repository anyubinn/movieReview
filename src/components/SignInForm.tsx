'use client'

import Link from "next/link";
import {signIn} from "@/actions/auth";
import {useRouter} from "next/navigation";
import {SignInErrors} from "@/types/errors";
import styles from "@/styles/Form.module.css";
import {SignInFormState} from "@/libs/validation";
import {useConfirm} from "@/hooks/modal/useConfirm";
import React, {useActionState, useRef} from "react";
import {ConfirmModal} from "@/components/ConfirmModal";
import {useSignInValidation} from "@/hooks/auth/useSignInValidation";

const initialState: SignInFormState = { errors: {} };

export default function SignInForm() {
    const [state, formAction, pending] = useActionState<SignInFormState, FormData>(
        signIn,
        initialState
    )

    const {values, handleChange, handleSubmit, getClientError} = useSignInValidation();

    const getError = (field: keyof SignInErrors) => {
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
            <form ref={formRef} name="sign_in_form" id="sign_in_form" className={styles.form} action={formAction}
                  onSubmit={handleSubmit} onKeyDown={submitConfirm.blockEnterSubmit}>
                <h1>로그인</h1>
                <div className={styles.formOption}>
                    <label htmlFor="email">이메일</label>
                    <input type="email" name="email" className={styles.input}
                           value={values.email} onChange={handleChange}/>
                    {getError("email") && <p className={styles.errorMsg}>{getError("email")}</p>}
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="password">비밀번호</label>
                    <input type="password" name="password" className={styles.input} value={values.password}
                           onChange={handleChange}/>
                    {getError("password") && <p className={styles.errorMsg}>{getError("password")}</p>}
                </div>
                <div className={styles.buttonDiv}>
                    <button type="button" onClick={submitConfirm.open} disabled={pending}
                            className={styles.submitButton}>로그인
                    </button>
                    <button type="button" onClick={cancelConfirm.open} className={styles.cancelButton}>취소</button>
                </div>
                <Link href={"/signup"} className={styles.link}>아직 회원이 아니신가요?</Link>
            </form>
            <ConfirmModal isOpen={submitConfirm.isOpen} title="로그인" message="입력하신 정보로 로그인을 진행하시겠습니까?" confirmText="로그인"
                          cancelText="취소" onConfirm={submitConfirm.handleConfirm}
                          onCancel={submitConfirm.handleCancel} />
            <ConfirmModal isOpen={cancelConfirm.isOpen} title="로그인 취소" message="로그인을 취소하고 이전 페이지로 돌아가시겠습니까?" confirmText="확인" cancelText="취소" onConfirm={cancelConfirm.handleConfirm} onCancel={cancelConfirm.handleCancel} />
        </div>
    );
}