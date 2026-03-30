export interface SignInErrors {
    email?: string;
    password?: string;
}

export interface SignUpErrors extends SignInErrors {
    name?: string;
    nickname?: string;
    birthday?: string;
    checkPassword?: string;
}

export interface MovieErrors {
    title?: string;
    director?: string;
    release?: string;
    posterUrl?: string;
}