import {ReviewWithMovie} from "@/types/review";
import {Movie} from "@/types/movie";

export interface UserInfos extends User{
    role: string;
}

export interface ProfileProps {
    userId: number;
    userProfile: string | null;
    onClose: () => void;
}

export interface User {
    id: number;
    nickname: string;
    userProfile: string | null;
}

export interface UserProfilePageProps {
    searchParams: Promise<{
        page?: string;
        take?: string;
    }>
}

export interface UserInfoProps {
    user: UserInfos;
    reviews: ReviewWithMovie[];
    paginationInfo: {
        totalReviewCount: number;
        totalLikeMovieCount: number;
        page: number;
        take: number;
        pathName: string;
    }
    movies: Movie[];
}