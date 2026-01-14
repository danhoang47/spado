'server-only'

import { BadRequestError } from '@/core/errors'
import { z } from 'zod'

export const withZod =
    (schema: z.ZodAny, searchParams: Promise<unknown>) => async () => {
        const awaitedSearchParams = await searchParams
        const result = z.safeParse(schema, awaitedSearchParams)

        // Don't care about the error, just throw the error here
        if (!result.success) {
            throw new BadRequestError(result.error.message)
        }
    }
