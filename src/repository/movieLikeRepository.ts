import db from "@/libs/db";
import {Prisma} from "@/generated/prisma";

export async function findMovieLike(userId: number, movieId: number) {
    return db.movieLike.findFirst({
        where: {
            userId,
            movieId
        },
        select: {
            id: true
        }
    })
}

export async function toggleMovieLike(userId: number, movieId: number) {
    return db.$transaction(async (tx) => {
        try {
            await tx.movieLike.create({ data: { userId, movieId } });

            const updated = await tx.movie.update({
                where: { id: movieId },
                data: { likes: { increment: 1 } },
                select: { likes: true },
            });

            return updated.likes;
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
                const deleted = await tx.movieLike.deleteMany({ where: { userId, movieId } });
                let likes: number | undefined;
                if (deleted.count > 0) {
                    const updated = await tx.movie.update({
                        where: { id: movieId },
                        data: { likes: { decrement: 1 } },
                        select: { likes: true },
                    });
                    likes = updated.likes;
                }
                return likes;
            }
            throw e;
        }
    });
}