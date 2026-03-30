import { getUser } from "@/server/dal";
import {MovieProps} from "@/types/movie";
import CardClient from "@/components/CardClient";
import {findMovieLikes} from "@/repository/movieRepository";
import { findMovieLike } from "@/repository/movieLikeRepository";

export default async function Card({ movie }: MovieProps) {
    const user = await getUser();

    const likeRow = user ? await findMovieLike(user.id, movie!.id) : null;
    const isLiked = !!likeRow;
    const initialLikes = await findMovieLikes(movie!.id);

    return (
        <CardClient movie={movie!} isLiked={isLiked} initialLikes={initialLikes!.likes} userId={user ? user?.id : null} userRole={user ? user?.role : null} />
    );
}
