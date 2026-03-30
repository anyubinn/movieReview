import Comment from "./Comment";
import {CommentListProps} from "@/types/review";
import styles from "@/styles/CommentList.module.css";

export default function CommentList({comments, user, totalCount}: CommentListProps) {
    return (
        <div className={styles.wrap}>
            <h3>REVIEWS</h3>
            <hr className={styles.commentHr} />
            <ul className={styles.commentList}>
                {comments.map((comment) => (
                    <li key={comment.id} className={styles.comment}>
                        <Comment comment={comment} userId={user?.id} userRole={user?.role} />
                        <hr />
                    </li>
                ))}
            </ul>
        </div>
    );
}