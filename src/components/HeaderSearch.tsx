'use client'

import SearchBar from "@/components/SearchBar";
import {useRouter, useSearchParams} from "next/navigation";
import {useCallback} from "react";

export default function HeaderSearch() {
    const router = useRouter();
    const searchParam = useSearchParams();

    const currentSearch = searchParam.get('search') ?? "";

    const onSearchAction = useCallback((keyword: string) => {
        const params = new URLSearchParams(searchParam?.toString() ?? '');

        if (keyword !== currentSearch) {
            params.set('page', "1");
        }

        if (keyword) {
            params.set('search', keyword);
        } else {
            params.delete('search');
        }
        router.replace(`/?${params.toString()}`, { scroll: false })
    }, [searchParam, router, currentSearch]);
    return <SearchBar onSearchAction={onSearchAction} />
};