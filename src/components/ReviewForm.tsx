'use client';

import {useActionState} from "react";
import { createReview } from "@/actions/review";
import StarRating from "@/components/StarRating";
import { VscChromeClose } from "react-icons/vsc";
import {ReviewCommentProps} from "@/types/review";
import { ReviewFormState } from "@/libs/validation";
import styles from "@/styles/ReviewForm.module.css";

const initialState: ReviewFormState = { errors: {} };

export default function ReviewForm({movieId, userId, rating, changeRating, onClose}: ReviewCommentProps) {
    const wrappedAction = async (prev: ReviewFormState, formData: FormData) => {
        const next = await createReview(userId, movieId, rating, prev, formData);
        const hasError = next.errors && Object.keys(next.errors).length > 0;
        if (!hasError) onClose();
        return next;
    };

    const [state, formAction, pending] = useActionState<ReviewFormState, FormData>(
        wrappedAction,
        initialState
    );

    return (
        <div>
            <div className={styles.divider}>
                <div className={styles.top}>
                    <h3>I watched...</h3>
                    <VscChromeClose className={styles.closeBtn} onClick={onClose} />
                </div>
            </div>

            <form id="reviewForm" className={styles.form} action={formAction}>
                <input
                    type="text"
                    placeholder="Add a review"
                    name="content"
                    className={styles.reviewInput}
                />
                <input type="hidden" name="rating" value={String(rating)} />
                {state?.errors?.content && <p>{state.errors.content[0]}</p>}
            </form>

            <div className={styles.bottom}>
                <StarRating value={rating} onChange={changeRating} />
                <button
                    type="submit"
                    form="reviewForm"
                    className={styles.submitBtn}
                    disabled={pending}
                >
                    {pending ? 'Saving…' : 'SAVE'}
                </button>
            </div>
        </div>
    );
}
