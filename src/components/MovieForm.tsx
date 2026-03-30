'use client'

import {useRouter} from "next/navigation";
import {MovieErrors} from "@/types/errors";
import {createMovie} from "@/actions/movie";
import {useActionState, useRef} from "react";
import styles from "@/styles/Form.module.css";
import {useImage} from "@/hooks/image/useImage";
import {MovieFormState} from "@/libs/validation";
import {useConfirm} from "@/hooks/modal/useConfirm";
import {ConfirmModal} from "@/components/ConfirmModal";
import {useMovieValidation} from "@/hooks/movie/useMovieValidation";

const initialState: MovieFormState = {errors: {}};

export default function MovieForm() {
    const [state, formAction, pending] = useActionState<MovieFormState, FormData>(
        createMovie,
        initialState
    )
    const {values, handleChange, handleSubmit, getClientError} = useMovieValidation({});
    const {imageSrc, handleImagePreview, handleImageError} = useImage();

    function getError(field: keyof MovieErrors) {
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
            <form ref={formRef} name="movie_form" id="movie_form" className={styles.form} action={formAction}
                  onSubmit={handleSubmit} onKeyDown={submitConfirm.blockEnterSubmit}>
                <h1>Add Movie</h1>
                <div className={styles.formOption}>
                    <label htmlFor="title">Title</label>
                    <input type="text" name="title" className={styles.input} value={values.title} onChange={handleChange}/>
                    {getError("title") && <p className={styles.errorMsg}>{getError("title")}</p> }
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="director">Director</label>
                    <input type="text" name="director" className={styles.input} value={values.director} onChange={handleChange}/>
                    {getError("director") && <p className={styles.errorMsg}>{getError("director")}</p> }
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="release">Release</label>
                    <input type="text" name="release" className={styles.input} value={values.release} onChange={handleChange}/>
                    {getError("release") && <p className={styles.errorMsg}>{getError("release")}</p> }
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="story">Story</label>
                    <input type="text" name="story" className={styles.input} value={values.story} onChange={handleChange}/>
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="subStory"> Sub Story</label>
                    <textarea name="subStory" className={styles.textarea} value={values.subStory} onChange={handleChange}/>
                </div>
                <div className={styles.formOption}>
                    <label htmlFor="posterUrl">Poster File</label>
                    <input type="file" name="posterUrl" className={styles.input}
                           onChange={(e) => {
                               const file = e.target.files?.[0];
                               if (file) handleImagePreview(file);
                           }}/>
                    <div className="preview">
                        {imageSrc && <img className={styles.previewImage} src={imageSrc} alt="preview-img" onError={handleImageError}/>}
                    </div>
                    {getError("posterUrl") && <p className={styles.errorMsg}>{getError("posterUrl")}</p>}
                </div>
                <div className={styles.buttonDiv}>
                    <button type="button" onClick={submitConfirm.open} disabled={pending} className={styles.submitButton}>SAVE</button>
                    <button type="button" onClick={cancelConfirm.open} className={styles.cancelButton}>취소</button>
                </div>
            </form>
            <ConfirmModal isOpen={submitConfirm.isOpen} title="영화 추가" message="입력하신 정보로 영화 추가를 진행하시겠습니까?" confirmText="추가" cancelText="취소" onConfirm={submitConfirm.handleConfirm} onCancel={submitConfirm.handleCancel}/>
            <ConfirmModal isOpen={cancelConfirm.isOpen} title="영화 추가 취소" message="영화 추가를 취소하고 이전 페이지로 돌아가시겠습니까?" confirmText="확인" cancelText="취소" onConfirm={cancelConfirm.handleConfirm} onCancel={cancelConfirm.handleCancel}/>
        </div>
    );
};