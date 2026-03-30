import {PaginationProps} from "@/types/pagination";
import Link from "next/link";
import styles from "@/styles/Pagination.module.css";

export default function Pagination({pageNum, search, take, totalCount, pathName}: PaginationProps) {
    const totalPage = Math.ceil(totalCount / take);
    const hasPrev = pageNum > 1;
    const hasNext = pageNum < totalPage;
    const pages = Array.from({ length: totalPage }, (_, i) => i + 1);
    const searchQuery = search?.trim() ? search : undefined;

    const makeQuery = (page: number) => ({
        ...(searchQuery ? { search: searchQuery } : {}),
        page,
        take,
    });

    return (
        <div className={styles.container}>
            {hasPrev ? (
                <Link href={{
                    pathname: pathName,
                    query: makeQuery(pageNum - 1)
                }} className={styles.btn}>&lt; 이전</Link>
            ) : (
                <span className={styles.banBtn}>&lt; 이전</span>
            )}
            <div className={styles.pageList}>
                {pages.map((num) => (
                    <Link key={num}
                        href={{
                            pathname: pathName,
                            query: makeQuery(num),
                        }}
                        className={
                            num === pageNum ? styles.activePageBtn : styles.pageBtn
                        }>{num}</Link>
                ))}
            </div>
            {hasNext ? (
                <Link href={{
                    pathname: pathName,
                    query: makeQuery(pageNum + 1)
                }} className={styles.btn}>다음 &gt;</Link>
            ) : (
                <span className={styles.banBtn}>다음 &gt;</span>
            )}
        </div>
    )
};