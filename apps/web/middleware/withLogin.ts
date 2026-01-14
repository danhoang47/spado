import { getAuth } from 'firebase-admin/auth'
import { cookies } from 'next/headers'

import { UnAuthError } from '@/core/errors'
import { Context } from '@/core/types'

export const withLogin = async (): Promise<Partial<Context>> => {
    const cookieStore = await cookies()
    const sessionId = cookieStore.get('session_id')

    if (!sessionId) {
        throw new UnAuthError()
    }

    const sessionIdValue = sessionId.value
    const firebaseAdminAuth = getAuth()

    try {
        const decodedClaims = await firebaseAdminAuth.verifySessionCookie(
            sessionIdValue,
            true
        )

        return {
            uid: decodedClaims.uid
        }
    } catch (_error) {
        throw new UnAuthError()
    }
}
