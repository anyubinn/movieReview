import db from "@/libs/db";

export async function findAllReviews(movieId: number, skip: number, take: number) {
    const [reviews, totalCount] = await Promise.all([
        db.review.findMany({
            where: {movieId},
            orderBy: {
                createdAt: 'desc'
            },
            skip,
            take,
            include: {
                reviewer: {
                    select: {
                        id: true,
                        nickname: true,
                        userProfile: true,
                    }
                }
            }
        }),
        db.review.count({
            where: {movieId}
        })
    ])
    return {reviews, totalCount}
}

export async function createNewReview(movieId: number, userId: number, content: string, rate: number) {
    return db.$transaction(async (tx) => {
        await tx.review.create({
            data: {
                content,
                movieId,
                rate,
                reviewerId: userId,
            },
        });

        const movie = await tx.movie.findUnique({
            where: { id: movieId },
            select: { reviewCount: true, ratingSum: true },
        });

        if (!movie) {
            throw new Error("Movie not found");
        }

        const newReviewCount = movie.reviewCount + 1;
        const newRatingSum = movie.ratingSum + rate;
        const newRatingAvg = newRatingSum / newReviewCount;

        const updated = await tx.movie.update({
            where: { id: movieId },
            data: {
                reviewCount: newReviewCount,
                ratingSum: newRatingSum,
                ratingAvg: newRatingAvg,
            },
            select: {
                reviewCount: true,
                ratingAvg: true,
            },
        });

        return {
            reviewCount: updated.reviewCount,
            ratingAvg: updated.ratingAvg,
        };
    });
}

export async function findById(reviewId: number) {
    return db.review.findUnique({
        where: {
            id: reviewId
        }
    })
}

export async function deleteOneReview(reviewId: number, movieId: number) {
    return db.$transaction(async (tx) => {
        const review = await tx.review.findUnique({
            where: {
                id: reviewId
            },
            select: {
                rate: true
            }
        })

        await tx.review.delete({
            where: {
                id: reviewId
            }
        })

        const movie = await tx.movie.findUnique({
            where: { id: movieId },
            select: { reviewCount: true, ratingSum: true },
        });

        if (!movie) {
            throw new Error("Movie not found");
        }

        const newReviewCount = movie.reviewCount - 1;
        const newRatingSum = movie.ratingSum - review!.rate;
        const newRatingAvg = newRatingSum / newReviewCount;

        await tx.movie.update({
            where: {id: movieId},
            data: {
                reviewCount: newReviewCount,
                ratingSum: newRatingSum,
                ratingAvg: newRatingAvg,
            }
        })
    })
}

export async function findMyReview(reviewerId: number, skip: number, take: number) {
    const [reviews, totalReviewCount] = await Promise.all([
        db.review.findMany({
            where: {reviewerId},
            orderBy: {
                createdAt: 'desc'
            },
            skip,
            take,
            include: {
                reviewer: {
                    select: {
                        id: true,
                        nickname: true,
                        userProfile: true,
                    }
                },
                movie: {
                    select: {
                        id: true,
                        title: true,
                        posterUrl: true,
                        likes: true
                    }
                }
            }
        }),
        db.review.count({
            where: {reviewerId}
        })
    ])
    return {reviews, totalReviewCount}
}