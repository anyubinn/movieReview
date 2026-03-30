import db from "@/libs/db";

export async function createNewMovie(title: string, director: string, release: number, posterUrl: string, story?: string, subStory?: string) {
    return db.movie.create({
        data: {
            title,
            director,
            release,
            story,
            subStory,
            posterUrl
        }
    })
}

export async function findMovie(movieId: number) {
    return db.movie.findUnique({
        where: {id: movieId},
        select: {
            id: true,
            title: true,
            director: true,
            release: true,
            story: true,
            subStory: true,
            posterUrl: true,
            likes: true,
            reviewCount: true,
            ratingAvg: true
        }
    })
}

export async function findKeywordMovie(keyword: string, skip: number, take: number) {
    const [movies, totalCount] = await Promise.all([
        db.movie.findMany({
            where: {
                title: {contains: keyword}
            },
            skip,
            take
        }),
        db.movie.count({
            where: {
                title: {contains: keyword}
            }
        })
    ])
    return {movies, totalCount}
}

export async function findMovieLikes(movieId: number) {
    return db.movie.findFirst({
        where: {
            id: movieId
        },
        select: {
            likes: true
        }
    })
}

export async function findMyLikeMovies(userId: number, skip: number, take: number) {
    const [movies, totalLikeMovieCount] = await Promise.all([
        db.movie.findMany({
            where: {
                movieLikes: {
                    some: { userId },
                },
            },
            skip,
            take,
            select: {
                id: true,
                title: true,
                posterUrl: true,
                likes: true,
            },
        }),
        db.movie.count({
            where: {
                movieLikes: {
                    some: {userId}
                }
            }
        })
    ])
    return {movies, totalLikeMovieCount};
}

export async function updateMovieInfo(id: number, title: string, director: string, release: number, posterUrl: string | undefined, story?: string | undefined, subStory?: string) {
    return db.movie.update({
        where: {id},
        data: {title, director, release, story, subStory, posterUrl}
    })
}