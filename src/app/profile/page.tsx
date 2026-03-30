import {getUser} from "@/server/dal";
import Header from "@/components/Header";
import UserInfo from "@/components/UserInfo";
import {findMyReview} from "@/repository/reviewRepository";
import {findMyLikeMovies} from "@/repository/movieRepository";
import {UserProfilePageProps} from "@/types/user";
import {parsePositiveInt} from "@/libs/pagination";

export default async function UserProfilePage({searchParams}: UserProfilePageProps) {
    const {page, take} = await searchParams;
    const pageNum = parsePositiveInt(page, 1);
    const takeNum = parsePositiveInt(take, 2);
    const skip = (pageNum - 1) * takeNum;

    const user = await getUser();
    const {reviews, totalReviewCount} = await findMyReview(user!.id, skip, takeNum);
    const {movies, totalLikeMovieCount} = await findMyLikeMovies(user!.id, skip, takeNum);
    return (
        <div>
            <Header />
            {user && <UserInfo user={user} reviews={reviews} paginationInfo={{totalReviewCount, totalLikeMovieCount, page: pageNum, take: takeNum, pathName: "/profile"}} movies={movies}/>}
        </div>
    )
};