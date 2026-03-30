import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/server/session'

const PROTECTED_PREFIXES = ['/admin']
const AUTH_PREFIXES = ['/profile']

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl

    const isProtected = PROTECTED_PREFIXES.some(p => pathname.startsWith(p))
    const isAuthRoute = AUTH_PREFIXES.some(p => pathname.startsWith(p))

    const token = req.cookies.get('session')?.value
    const session = await decrypt(token)

    if (!session?.userId) {
        if (isAuthRoute || isProtected) {
            return NextResponse.redirect(new URL('/signin', req.url))
        }
    }

    if (isProtected) {
        if (session?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/', req.url))
        }
    }

    const isAuthPage = pathname === '/signin' || pathname === '/signup'
    if (isAuthPage && session?.userId) {
        const dest = session.role === 'ADMIN' ? '/admin' : '/'
        if (!pathname.startsWith(dest)) {
            return NextResponse.redirect(new URL(dest, req.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
