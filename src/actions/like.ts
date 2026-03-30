'use server'

import {toggleMovieLike} from "@/repository/movieLikeRepository";

export async function updateMovieLike(userId: number, movieId: number) {
    return await toggleMovieLike(userId, movieId);
}