import { NextResponse, type NextRequest } from 'next/server'

import auth from '@/lib/firebase/auth/admin'

const TTL = 60 * 60 * 24 * 5 * 1000 // 5 days
const SESSION_COOKIE_OPTIONS = {
    maxAge: TTL,
    httpOnly: true,
    secure: true
}

// TODO: Add csrfToken
export async function POST(req: NextRequest) {
    const body = (await req.json()) as { token?: string }

    if (!body.token) {
        return NextResponse.json({ error: 'Bad request' }, { status: 400 })
    }

    const { token } = body

    const sessionCookie = await auth.createSessionCookie(token, {
        expiresIn: TTL
    })
    const res = NextResponse.json({ ok: true }, { status: 200 })

    res.cookies.set('session', sessionCookie, SESSION_COOKIE_OPTIONS)

    return res
}
