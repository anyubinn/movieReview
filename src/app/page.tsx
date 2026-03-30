import Header from "@/components/Header";
import {MainPageProps} from "@/types/movie";
import CardList from "@/components/CardList";
import {findKeywordMovie} from "@/repository/movieRepository";
import Pagination from "@/components/Pagination";
import {parsePositiveInt} from "@/libs/pagination";


export default async function MainPage({searchParams}: MainPageProps) {
    const { search, page, take } = await searchParams;
    const query = (search ?? "").toLowerCase();

    const pageNum = parsePositiveInt(page, 1);
    const takeNum = parsePositiveInt(take, 2);

    const skip = (pageNum - 1) * takeNum;

    const {movies, totalCount} = await findKeywordMovie(query, skip, takeNum);

    return (
        <div>
            <Header showSearch={true} />
            {movies.length > 0 ? <CardList movies={movies} /> : <p>검색 결과가 없습니다.</p>}
            {movies.length > 0 && <Pagination pageNum={pageNum} search={query} take={takeNum} totalCount={totalCount} pathName={"/"} />}
        </div>
    );
}