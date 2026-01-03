import { credential, initializeApp, ServiceAccount } from 'firebase-admin'

import serviceAccountJson from '@/serviceAccountKey.json'

const serviceAccount = {
    ...serviceAccountJson,
    private_key: serviceAccountJson.private_key.replace(/\\n/g, '\n')
} as ServiceAccount

const adminApp = initializeApp({
    credential: credential.cert(serviceAccount)
})

export default adminApp
