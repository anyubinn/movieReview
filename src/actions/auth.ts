'use server'

import bcrypt from "bcrypt";
import {redirect} from "next/navigation";
import {createCookie, deleteCookie} from "@/server/session";
import {createUser, findUser, isExistedUser} from "@/repository/userRepository";
import {SignUpFormState, SignUpFormSchema, SignInFormState, SignInFormSchema} from "@/libs/validation";

export async function signUp(prevState: SignUpFormState, formData: FormData) {

    const validatedFields = SignUpFormSchema.safeParse({
        email: formData.get('email'),
        name: formData.get('name'),
        nickname: formData.get('nickname'),
        birthday: formData.get('birthday'),
        password: formData.get('password')
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const {email, name, nickname, birthday, password} = validatedFields.data;
    const exists = await isExistedUser(email);

    if (exists) {
        return {
            errors: {email: ['이미 가입된 이메일입니다.']}
        }
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await createUser(email, name, passwordHash, nickname, birthday);

    redirect("/signin");
}

export async function signIn(prevState: SignInFormState, formData: FormData) {

    const validatedFields = SignInFormSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password')
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const {email, password} = validatedFields.data;
    const user = await findUser(email);

    if (!user) {
        return {
            errors: {password: ['이메일 또는 비밀번호가 일치하지 않습니다.']}
        }
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) {
        return {
            errors: {password: ['이메일 또는 비밀번호가 일치하지 않습니다.']}
        }
    }

    await createCookie(user.id, user.role);

    redirect("/");
}

export async function signOut() {
    await deleteCookie();
    redirect("/");
}