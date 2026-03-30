'use server';

import { revalidatePath } from 'next/cache';
import {ReviewFormSchema, ReviewFormState} from '@/libs/validation';
import {createNewReview, deleteOneReview, findById} from "@/repository/reviewRepository";

export async function createReview(
    userId: number,
    movieId: number,
    rating: number,
    state: ReviewFormState,
    formData: FormData
) {

    const validatedFields = ReviewFormSchema.safeParse({
        content: formData.get('content')
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const {content} = validatedFields.data;

    await createNewReview(movieId, userId, content, rating);

    revalidatePath(`/movie/${movieId}`);

    return { errors: {}, message: '리뷰가 등록되었습니다.' };
}

export async function deleteReview(userId: number, reviewId: number, userRole: string, movieId: number) {
    const review = await findById(reviewId);

    if (!review) {
        return { errors: {}, message: '해당 리뷰가 존재하지 않습니다.' };
    }

    if (userRole === 'ADMIN' || userId === review?.reviewerId) {
        await deleteOneReview(reviewId, movieId);
    }

    revalidatePath(`/movie/${movieId}`);

    return { errors: {}, message: '리뷰가 삭제되었습니다.' };
}