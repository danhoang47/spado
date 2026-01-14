'server-only'

import { AppError } from '@/core/errors'
import { Context } from '@/core/types'

type PageProps = {
    params?: unknown
    searchParams?: Promise<Record<string, string | string[] | undefined>>
}

type MiddlewareFnc = (args?: unknown) => Promise<Partial<Context>> | void

type RenderFnc = (ctx: Context) => React.ReactNode

type CurriedFnc = (pageProps?: PageProps) => Promise<React.ReactNode>

const EMPTY_CONTEXT: Partial<Context> = {}

type ComposeOverload = {
    (r: RenderFnc): CurriedFnc
    (f: MiddlewareFnc, s: RenderFnc): CurriedFnc
    (f: MiddlewareFnc, s: MiddlewareFnc, r: RenderFnc): CurriedFnc
}

export const compose: ComposeOverload = (...composeFnc: unknown[]) => {
    return async (pageProps?: PageProps) => {
        try {
            const renderFnc = composeFnc[composeFnc.length - 1] as RenderFnc
            const middlewareFnc = composeFnc.slice(
                0,
                composeFnc.length - 1
            ) as Array<MiddlewareFnc>
            const ctx = (await middlewareFnc.reduce(async (acc, fn) => {
                const result = fn(pageProps)

                if (result && result instanceof Promise) {
                    const awaitedResult = await result
                    return {
                        ...acc,
                        ...awaitedResult
                    }
                }

                return acc
            }, Promise.resolve(EMPTY_CONTEXT))) as Context

            return renderFnc(ctx)
        } catch (error) {
            if (error instanceof AppError) {
                throw error
            }

            throw new AppError()
        }
    }
}
