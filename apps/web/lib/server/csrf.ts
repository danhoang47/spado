'server only'

import { createHmac, randomBytes, timingSafeEqual } from 'crypto'

const SECRET = process.env.CSRF_SECRET_KEY as string
const RANDOM_SIZE = 32
const HMAC_ALGO = 'sha256'

export const generateCsrfToken = (source: string) => {
    const random = randomBytes(RANDOM_SIZE)
    const randomAsHex = random.toString('hex')

    const message = `${source.length}!${source}!${RANDOM_SIZE}!${randomAsHex}`
    const hmac = createHmac(HMAC_ALGO, SECRET)

    hmac.update(message)

    return hmac.digest('hex') + '.' + randomAsHex
}

export const verifyCsrfToken = (token: string, sessionId: string) => {
    const tokenParts = token.split('.')

    if (tokenParts.length !== 2) return false

    const [hmac, random] = tokenParts as [string, string]
    const message = `${sessionId.length}!${sessionId}!${RANDOM_SIZE}!${random}`

    const expectedHmac = createHmac(HMAC_ALGO, SECRET)
    expectedHmac.update(message)
    const expectedDigest = expectedHmac.digest()
    const receivedDigest = Buffer.from(hmac, 'hex')

    if (receivedDigest.length !== expectedDigest.length) {
        return false
    }
    return timingSafeEqual(receivedDigest, expectedDigest)
}
