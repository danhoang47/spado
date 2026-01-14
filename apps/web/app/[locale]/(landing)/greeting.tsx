'use client'

import { use } from 'react'

const Greeting = ({ value }: { value: Promise<unknown> }) => {
    const valueP = use(value)

    return <div>Hello, World</div>
}

export default Greeting
