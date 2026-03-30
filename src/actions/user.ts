'use server'

import {revalidatePath} from "next/cache";
import {fileUpload} from "@/libs/fileUpload";
import {ProfileFormState} from "@/libs/validation";
import {updateProfileUrl} from "@/repository/userRepository";

export async function updateProfile(state: ProfileFormState, formData: FormData) {
    const userId = Number(formData.get("userId"));
    const profileFile = formData.get("profile") as File | null;

    if (!profileFile || profileFile.size === 0) {
        return {
            errors: {profileFile: ["프로필 이미지를 입력해주세요."]}
        }
    }

    const profileUrl = await fileUpload(profileFile, "profile");

    if (!profileUrl) {
        return {
            errors: { profileFile: ["이미지 파일 형식에 맞지 않습니다."]}
        };
    }

    await updateProfileUrl(userId, profileUrl);

    revalidatePath('/profile');

    return {
        message: "프로필이 업데이트되었습니다.",
    };
}