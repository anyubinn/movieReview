import {z} from 'zod';

export const SignUpFormSchema = z.object({
    email: z.string().email({message: '유효한 이메일이 아닙니다.'}).trim(),
    name: z.string().min(1, {message: '이름은 필수입니다.'}).trim(),
    nickname: z.string().min(2, {message: '닉네임은 2자 이상입니다.'}).trim(),
    birthday: z
        .string()
        .min(1, { message: '생일은 필수입니다.' })
        .regex(/^\d{4}-\d{2}-\d{2}$/, {
            message: '잘못된 날짜 형식입니다.'
        })
        .refine((val) => !isNaN(new Date(val).getTime()), {
            message: '유효한 날짜가 아닙니다.'
        })
        .refine((val) => new Date(val) <= new Date(), {
        message: '미래 날짜는 선택할 수 없습니다.'
    }),
    password: z.string().min(8, {message: '비밀번호는 8자 이상입니다.'}).trim()
})

export type SignUpFormState = {
    errors?: {
        email?: string[]
        name?: string[]
        nickname?: string[]
        birthday?: string[]
        password?: string[]
        checkPassword?: string[]
    };
    message?: string;
};

export const SignInFormSchema = z.object({
    email: z.string().email({message: '유효한 이메일이 아닙니다.'}).trim(),
    password: z.string().min(1, {message: '비밀번호는 필수 입력값입니다.'}).trim()
})

export type SignInFormState = {
    errors?: {
        email?: string[]
        password?: string[]
    };
    message?: string;
};

export const ReviewFormSchema = z.object({
    content: z.string().min(1, {message: '리뷰 내용을 입력해주세요.'}).trim()
})

export type ReviewFormState = {
    errors?: {
        content?: string[]
    }
    message?: string;
}

export const MovieFormSchema = z.object({
    title: z.string().min(1, {message: '영화 제목을 입력해주세요.'}).trim(),
    director: z.string().min(1, {message: '감독을 입력해주세요.'}).trim(),
    release: z
        .coerce
        .number({ message: "개봉 연도는 숫자여야 합니다." })
        .int({message: "개봉 연도는 정수여야 합니다."})
})

export type MovieFormState = {
    errors?: {
        title?: string[],
        director?: string[],
        release?: string[],
        posterUrl?: string[]
    }
    message?: string;
}

export type ProfileFormState = {
    errors?: {
        profileFile?: string[]
    }
    message?: string;
}