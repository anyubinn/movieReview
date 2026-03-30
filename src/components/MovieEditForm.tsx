'use client'

import {MovieProps} from "@/types/movie";
import {useRouter} from "next/navigation";
import {MovieErrors} from "@/types/errors";
import {updateMovie} from "@/actions/movie";
import {useImage} from "@/hooks/image/useImage";
import {MovieFormState} from "@/libs/validation";
import React, {useActionState, useRef} from "react";
import {useConfirm} from "@/hooks/modal/useConfirm";
import {ConfirmModal} from "@/components/ConfirmModal";
import styles from "@/styles/MovieEditForm.module.css";
import {useMovieValidation} from "@/hooks/movie/useMovieValidation";

const initialState: MovieFormState = {errors: {}}

export default function MovieEditForm({movie}: MovieProps) {
    const [state, formAction] = useActionState<MovieFormState, FormData>(
        updateMovie, initialState
    )
    const {values, handleChange, handleSubmit, getClientError} = useMovieValidation({
        title: movie?.title,
        director: movie?.director,
        release: movie?.release,
        story: movie?.story ?? "",
        subStory: movie?.subStory ?? "",
        posterUrl: movie?.posterUrl
    });
    const {imageSrc, handleImagePreview, handleImageError} = useImage(movie?.posterUrl);

    const getError = (field: keyof MovieErrors) => {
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
            <form ref={formRef} id="movieEditForm" action={formAction} onSubmit={handleSubmit} onKeyDown={submitConfirm.blockEnterSubmit}>
                <div className={styles.cardContent}>
                    <div className={styles.cardLeft}>
                        {imageSrc && <img className={styles.cardImage} src={imageSrc} onError={handleImageError}/>}
                        <input type="file" name="posterUrl" onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleImagePreview(file);
                        }}/>
                        {getError("posterUrl") && <p className={styles.errorMsg}>{getError("posterUrl")}</p>}
                    </div>
                    <div className={styles.cardMiddle}>
                        <div>
                            <input type="hidden" name="movieId" value={movie?.id}/>
                            <input type="text" name="title" className={styles.inputTitle} value={values.title}
                                   onChange={handleChange}/>
                            {getError("title") && <p className={styles.errorMsg}>{getError("title")}</p>}
                        </div>
                        <div className={styles.release}>
                            <input type="text" name="release" className={styles.inputYear} value={values.release}
                                   onChange={handleChange}/>
                            <p className={styles.pDirected}>Directed by</p>
                            <input type="text" name="director" className={styles.input} value={values.director}
                                   onChange={handleChange}/>
                        </div>
                        {getError("release") && <p className={styles.errorMsg}>{getError("release")}</p>}
                        {getError("director") && <p className={styles.errorMsg}>{getError("director")}</p> }
                        <div>
                            <input type="text" name="story" className={styles.inputStory} value={values.story} onChange={handleChange}/>
                        </div>
                        <div>
                            <textarea name="subStory" className={styles.textarea} value={values.subStory} onChange={handleChange}/>
                        </div>
                    </div>
                </div>
            </form>
            <div className={styles.bottom}>
                <button type="button" onClick={submitConfirm.open} form="movieEditForm"
                        className={styles.submitBtn}>SAVE
                </button>
                <button type="button" onClick={cancelConfirm.open} className={styles.cancelButton}>취소</button>
            </div>
            <ConfirmModal isOpen={submitConfirm.isOpen} title="영화 수정" message="입력하신 정보로 영화 수정을 진행하시겠습니까?"
                          confirmText="수정" cancelText="취소" onConfirm={submitConfirm.handleConfirm}
                          onCancel={submitConfirm.handleCancel} />
            <ConfirmModal isOpen={cancelConfirm.isOpen} title="영화 수정 취소" message="영화 수정을 취소하고 이전 페이지로 돌아가시겠습니까?" confirmText="확인" cancelText="취소" onConfirm={cancelConfirm.handleConfirm} onCancel={cancelConfirm.handleCancel} />
        </div>
    );
};