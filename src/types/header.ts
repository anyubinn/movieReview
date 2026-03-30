export interface HeaderProps {
    showSearch?: boolean;
}

export interface SearchProps {
    onSearchAction: (keyword: string) => void;
}