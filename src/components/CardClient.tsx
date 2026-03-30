'use client'

import {useState} from "react";
import Review from "@/components/Review";
import {FaCommentDots} from "react-icons/fa6";
import {CardClientProps} from "@/types/movie";
import styles from "@/styles/Card.module.css";
import {useImage} from "@/hooks/image/useImage";
import LikeButton from "@/components/LikeButton";

export default function CardClient({movie, isLiked, initialLikes, userId, userRole}: CardClientProps) {
    const [rating, setRating] = useState(0);
    const {handleImageError} = useImage(movie.posterUrl);

    return (
        <div>
            <div className={styles.cardContent}>
                <div>
                    <img src={movie.posterUrl} className={styles.cardImage} alt={movie.title} onError={handleImageError} />
                    <div className={styles.cardLeft}>
                        <LikeButton
                            movieId={movie.id}
                            userId={userId}
                            isLiked={isLiked}
                            initialLikes={initialLikes}
                        />
                        <div className={styles.comments}>
                            <FaCommentDots />
                            <p>{movie.reviewCount}</p>
                        </div>
                    </div>
                </div>
                <div className={styles.cardMiddle}>
                    <h1 className={styles.cardTitle}>{movie.title}</h1>
                    <p>
                        <b>{movie.release}</b> Directed by <b>{movie.director}</b>
                    </p>
                    <p className={styles.cardStory}>{movie.story}</p>
                    <i className={styles.subStory}>{movie.subStory}</i>
                </div>
                <div className={styles.cardRight}>
                    <Review movieId={movie.id} userId={userId!} userRole={userRole!} rating={rating} changeRating={setRating} />
                    <div className={styles.rating}>
                        <p>RATINGS</p>
                        <p className={styles.ratingCount}>{movie.reviewCount} FANS</p>
                    </div>
                    <hr className={styles.divider} />
                    <div className={styles.ratingGraph}>
                        <p>{movie.ratingAvg.toFixed(1)}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}