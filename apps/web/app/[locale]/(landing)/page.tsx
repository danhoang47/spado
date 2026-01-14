import { compose } from '@/middleware'
import { Suspense } from 'react'
import Greeting from './greeting'

const getPromise = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('ok')
        }, 4000)
    })
}

const Landing = compose(async () => {
    const result = getPromise()

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Greeting value={result} />
        </Suspense>
    )
})

export default Landing
