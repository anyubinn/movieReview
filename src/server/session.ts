import 'server-only';
import {SessionPayload} from "@/libs/definitions";
import {JWTPayload, jwtVerify, SignJWT} from "jose";
import {cookies} from "next/headers";

const secretKey = process.env.JWT_SECRET!;
const encodedKey = new TextEncoder().encode(secretKey);

export async function encrypt(payload: SessionPayload) {
    return new SignJWT(payload)
        .setProtectedHeader({alg: 'HS256'})
        .setIssuedAt()
        .setExpirationTime('1d')
        .sign(encodedKey)
}

export async function decrypt(session: string | undefined = ''): Promise<SessionPayload | null> {
    try {
        const {payload} = await jwtVerify(session, encodedKey, {
            algorithms: ['HS256'],
        });
        const p = payload as JWTPayload & Record<string, unknown>

        const userId = typeof p.userId === 'number' ? p.userId : NaN
        if (!Number.isFinite(userId)) return null

        const role = p.role === 'USER' || p.role === 'ADMIN' ? p.role : undefined
        const username = typeof p.username === 'string' ? p.username : undefined

        return { userId, role, username };
    } catch (error) {
        console.log('세션 인증 실패');
        return null;
    }
}

export async function createCookie(userId: number, role: 'ADMIN' | 'USER') {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const session = await encrypt({userId, role})

    const cookieStore = await cookies();

    cookieStore.set('session', session, {
        httpOnly: true,
        expires: expiresAt,
        sameSite: 'lax',
        path: '/'
    })
}

export async function deleteCookie() {
    const cookieStore = await cookies();
    cookieStore.delete('session');
}