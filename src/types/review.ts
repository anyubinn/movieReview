import {UserInfos} from "@/types/user";
import {Movie} from "@/types/movie";

export interface CommentInfo {
    id: number;
    content: string;
    rate: number;
    reviewerId: number;
    movieId: number;
    reviewer: {
        id: number;
        nickname: string;
        userProfile: string | null;
    }
}

export interface CommentProps {
    comment: CommentInfo;
    userId?: number;
    userRole?: string;
}

export interface CommentListProps {
    comments: CommentInfo[];
    user: UserInfos | null;
    totalCount: number;
}

export interface ReviewProps {
    movieId: number;
    userId: number;
    rating: number;
    changeRating: (v: number) => void;
}

export interface ReviewRoleProps extends ReviewProps {
    userRole: string;
}

export interface ReviewCommentProps extends ReviewProps {
    onClose: () => void;
}

export interface ReviewWithMovie extends CommentInfo {
    movie: Movie;
}

export interface ReviewWithMovieProps {
    reviews: ReviewWithMovie[];
    userRole: string;
}

export interface StarRatingProps {
    value: number;
    onChange: (v: number) => void;
    size?: number;
}