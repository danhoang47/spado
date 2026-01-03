import { NextResponse, type NextRequest } from 'next/server'

// TODO: Add csrfToken
export async function POST(req: NextRequest) {
    const res = NextResponse.redirect(new URL('/login', req.url), {
        status: 302
    })

    res.cookies.delete('session')

    return res
}
