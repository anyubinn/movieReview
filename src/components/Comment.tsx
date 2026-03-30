'use client'

import {CommentProps} from "@/types/review";
import {deleteReview} from "@/actions/review";
import styles from "@/styles/Comment.module.css";

export default function Comment({comment, userId, userRole}: CommentProps) {

    async function handleDelete() {
        await deleteReview(userId!, comment.id, userRole!, comment.movieId);
    }

    return (
        <div className={styles.comment}>
            <div>
                {comment.reviewer.userProfile ? <img src={comment.reviewer.userProfile} alt={"프로필 이미지"} className={styles.profile}/> : <img src="/img/profile.png" className={styles.profile} />}
            </div>
            <div className={styles.content}>
                <div className={styles.reviewTop}>
                    <div className={styles.user}>
                        <p className={styles.nickname}>Review by <b>{comment.reviewer.nickname}</b></p>
                        {"★".repeat(comment.rate)}
                    </div>
                    {(userRole === 'ADMIN' || userId === comment.reviewer.id) &&
                        <button className={styles.removeBtn} onClick={handleDelete}>REMOVE</button>}
                </div>
                <h4>{comment.content}</h4>
            </div>
        </div>
    );
}