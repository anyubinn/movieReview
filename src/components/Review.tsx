'use client';

import Link from "next/link";
import { useState } from "react";
import ReactModal from "react-modal";
import StarRating from "./StarRating";
import {ReviewRoleProps} from "@/types/review";
import styles from "@/styles/Review.module.css";
import ReviewForm from "@/components/ReviewForm";
import {modalStyles} from "@/styles/modalStyles";

export default function Review({movieId, userId, userRole, rating, changeRating}: ReviewRoleProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.review}>
            <div className={styles.divider}>
                {userId ? (
                    <>
                        <p>Rate</p>
                        <StarRating value={rating} onChange={changeRating} />
                    </>
                    ) : (
                        <p><Link className={styles.link} href="/signin">Sign in to rate</Link></p>
                )
                }
            </div>
            <div className={styles.divider}>
                {userId ? (
                    <button
                        className={styles.reviewBtn}
                        onClick={() => setIsOpen(true)}
                        type="button"
                    >
                        Review
                    </button>
                ) : (
                    <p><Link className={styles.link} href="/signin">Sign in to review</Link></p>
                )}
                <ReactModal
                    isOpen={isOpen}
                    onRequestClose={() => setIsOpen(false)}
                    ariaHideApp={false}
                    style={modalStyles}
                >
                    <ReviewForm movieId={movieId} userId={userId} rating={rating} changeRating={changeRating} onClose={() => setIsOpen(false)}  />
                </ReactModal>
            </div>
            {userRole === 'ADMIN' && (
                <div className={styles.divider}>
                    <p><Link className={styles.link} href={`/admin/movie/${movieId}`}>Edit Movie</Link></p>
                </div>
            )}
        </div>
    );
}
