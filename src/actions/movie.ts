"use server";

import {redirect} from "next/navigation";
import {fileUpload} from "@/libs/fileUpload";
import { MovieFormSchema, MovieFormState } from "@/libs/validation";
import {createNewMovie, updateMovieInfo} from "@/repository/movieRepository";

export async function createMovie(
    state: MovieFormState,
    formData: FormData
) {
    const validated = MovieFormSchema.safeParse({
        title: formData.get("title"),
        director: formData.get("director"),
        release: formData.get("release"),
    });

    if (!validated.success) {
        return {
            errors: validated.error.flatten().fieldErrors
        };
    }

    const { title, director, release } = validated.data;

    const posterFile = formData.get("posterUrl") as File | null;

    if (!posterFile || posterFile.size === 0) {
        return {
            errors: { posterUrl: ["포스터 이미지는 필수입니다."] }
        }
    }
    const posterUrl = await fileUpload(posterFile, "poster");

    if (!posterUrl) {
        return {
            errors: { posterUrl: ["이미지 파일 형식에 맞지 않습니다."]}
        }
    }

    const story = formData.get("story") as string | null;
    const subStory = formData.get("subStory") as string | null;

    await createNewMovie(
        title,
        director,
        release,
        posterUrl,
        story ?? undefined,
        subStory ?? undefined
    );

    redirect("/");
}

export async function updateMovie(
    state: MovieFormState,
    formData: FormData
): Promise<MovieFormState> {
    const movieId = Number(formData.get("movieId"));

    const validated = MovieFormSchema.safeParse({
        title: formData.get("title"),
        director: formData.get("director"),
        release: formData.get("release"),
    });

    if (!validated.success) {
        return {
            errors: validated.error.flatten().fieldErrors
        };
    }

    const { title, director, release } = validated.data;

    const posterFile = formData.get("posterUrl") as File | null;

    if (!posterFile || posterFile.size === 0) {
        return {
            errors: { posterUrl: ["포스터 이미지는 필수입니다."] }
        };
    }

    const posterUrl = await fileUpload(posterFile, "poster");

    if (!posterUrl) {
        return {
            errors: { posterUrl: ["이미지 파일 형식에 맞지 않습니다."]}
        }
    }

    const story = formData.get("story") as string | null;
    const subStory = formData.get("subStory") as string | null;

    await updateMovieInfo(
        movieId,
        title,
        director,
        release,
        posterUrl,
        story ?? undefined,
        subStory ?? undefined,
    );

    redirect(`/movie/${movieId}`);
}
