import Card from "@/components/Card";
import {getUser} from "@/server/dal";
import {PageProps} from "@/types/movie";
import Header from "@/components/Header";
import CommentList from "@/components/CommentList";
import {findMovie} from "@/repository/movieRepository";
import {findAllReviews} from "@/repository/reviewRepository";
import Pagination from "@/components/Pagination";
import {parsePositiveInt} from "@/libs/pagination";

export default async function MovieDetailPage({params, searchParams} : PageProps) {
    const {id} = await params;
    const {page, take} = await searchParams;
    const movieId = Number(id);
    const movie = await findMovie(movieId);
    if (!movie) {
        return (
            <>
                <Header />
                <p>해당 영화가 존재하지 않습니다.</p>
            </>
        )
    }
    const user = await getUser();

    const pageNum = parsePositiveInt(page, 1);
    const takeNum = parsePositiveInt(take, 1);
    const skip = (pageNum - 1) * takeNum;

    const {reviews, totalCount} = await findAllReviews(movieId, skip, takeNum);

    return (
        <div>
            <Header />
            <Card movie={movie} />
            {reviews.length > 0 ? <CommentList comments={reviews} user={user} totalCount={totalCount} /> : <p>No comments yet</p>}
            {totalCount !== 0 && <Pagination pageNum={pageNum} take={takeNum} totalCount={totalCount} pathName={`${movieId}`} />}
        </div>
    )
}