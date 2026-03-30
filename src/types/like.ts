export interface LikeProps {
    isLiked: boolean;
    userId: number | null;
    movieId: number;
    initialLikes: number;
}