'use client'

import React, {useEffect, useState} from "react";
import {SearchProps} from "@/types/header";
import styles from "@/styles/SearchBar.module.css";
import {useDebounce} from "@/hooks/useDebounce";

export default function SearchBar({onSearchAction}: SearchProps) {
    const [keyword, setKeyword] = useState("");

    const debouncedKeyword = useDebounce(keyword, 500);

    useEffect(() => {
        onSearchAction(debouncedKeyword);
    }, [debouncedKeyword, onSearchAction]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        setKeyword(value);
    }

    return (
        <div>
            <input type="text" className={styles.input} value={keyword} onChange={handleChange} />
        </div>
    );
}