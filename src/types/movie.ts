export interface MovieDetail {
    id: number;
    title: string;
    director: string;
    release: number;
    story: string | null;
    subStory: string | null;
    posterUrl: string;
    likes: number;
    reviewCount: number;
    ratingAvg: number;
}

export interface MovieProps {
    movie?: MovieDetail;
}

export interface CardClientProps {
    movie: MovieDetail;
    isLiked: boolean;
    initialLikes: number;
    userId: number | null;
    userRole: string | null;
}

export interface MovieListProps {
    movies: Movie[];
}

export interface Movie {
    id: number;
    title: string;
    posterUrl: string;
    likes: number;
}

export interface PageProps {
    params: Promise<{
        id: string;
    }>;
    searchParams: Promise<{
        page?: string;
        take?: string;
    }>
}

export interface MainPageProps {
    searchParams: Promise<{
        search?: string;
        page?: string;
        take?: string;
    }>;
}