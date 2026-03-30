"use client";

import {useState} from "react";
import {LikeProps} from "@/types/like";
import { updateMovieLike } from "@/actions/like";
import styles from "@/styles/LikeButton.module.css";

export default function LikeButton({ isLiked, userId, movieId, initialLikes }: LikeProps) {
    const [likes, setLikes] = useState(initialLikes);
    const [isMovieLiked, setIsMovieLiked] = useState(isLiked);

    async function handleClick() {
        if (userId) {
            const like = await updateMovieLike(userId, movieId);
            setLikes(like!);
            setIsMovieLiked(!isMovieLiked);
        }
    }

    return (
        <div className={styles.container}>
            <button type="button" onClick={handleClick} className={styles.likeBtn}>
                <img src={isMovieLiked ? "/img/red-heart.png" : "/img/white-heart.png"} className={styles.likeImage} />
            </button>
            <p>{likes}</p>
        </div>
    );
}