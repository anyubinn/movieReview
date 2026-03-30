import {PageProps} from "@/types/movie";
import Header from "@/components/Header";
import MovieEditForm from "@/components/MovieEditForm";
import {findMovie} from "@/repository/movieRepository";

export default async function AdminMovieUpdatePage({params}: PageProps) {
    const {id} = await params;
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
    return (
        <div>
            <Header />
            <MovieEditForm movie={movie} />
        </div>
    );
};