import 'server-only';
import {cookies} from "next/headers";
import {decrypt} from "@/server/session";
import {cache} from "react";
import {findById} from "@/repository/userRepository";

export const verifySession = cache(async () => {
    const cookie = (await cookies()).get('session')?.value;
    const session = await decrypt(cookie);

    return {isAuth: true, userId: session?.userId}
})

export const getUser = cache(async () => {
    const session = await verifySession();
    if (!session.userId) {
        return null;
    }
    try {
        return await findById(session.userId);
    } catch (error) {
        console.log('유저 패치 실패');
        return null;
    }
})