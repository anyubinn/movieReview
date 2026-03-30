import Comment from "./Comment";
import {ReviewWithMovieProps} from "@/types/review";
import styles from "@/styles/MyCommentList.module.css";
import Link from "next/link";

export default function MyCommentList({reviews, userRole}: ReviewWithMovieProps) {
    return (
        <div className={styles.wrap}>
            <h3>REVIEWS</h3>
            <hr className={styles.commentHr} />
            <ul className={styles.commentList}>
                {reviews.map((review) => (
                    <li key={review.id} className={styles.commentItem}>
                        <div className={styles.commentRow}>
                            {review.movie?.posterUrl ? (
                                <Link href={`/movie/${review.movie?.id}`}>
                                    <img
                                        src={review.movie.posterUrl}
                                        alt={review.movie.title}
                                        className={styles.poster}
                                    />
                                </Link>
                            ) : (
                                <div className={styles.posterPlaceholder}></div>
                            )}
                            <div className={styles.commentBody}>
                                <Comment comment={review} userId={review.reviewerId} userRole={userRole} />
                            </div>
                        </div>

                        <hr className={styles.commentDivider} />
                    </li>
                ))}
            </ul>
        </div>
    );
};