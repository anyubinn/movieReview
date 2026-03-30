export interface PaginationProps {
    pageNum: number;
    search?: string;
    take: number;
    totalCount: number;
    pathName: string;
}