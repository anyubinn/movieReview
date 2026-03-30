'use client'

import React from "react";
import Link from "next/link"
import {MovieListProps} from "@/types/movie";
import styles from "@/styles/CardList.module.css";

export default function CardList({movies}: MovieListProps) {
    function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
        e.currentTarget.src = "/img/no-img-icon-p.png";
    }

    return (
        <ul className={styles.cardList}>
            {movies.map((movie) => (
                <li key={movie.id}>
                    <Link href={`/movie/${movie.id}`}>
                        <img
                            src={movie.posterUrl}
                            className={styles.cardImage}
                            alt={movie.title}
                            onError={handleImageError}
                        />
                    </Link>
                </li>
            ))}
        </ul>
    );
}