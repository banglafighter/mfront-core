import type { HTTPDownloadResult, HTTPFailure, HTTPSuccess } from "./http-response.ts"
import type { PreparedHTTPRequest } from "./http-exchange.ts"

type MaybePromise<T> = T | Promise<T>

export interface HTTPInterceptor {
    onRequest?: (request: Readonly<PreparedHTTPRequest>) => MaybePromise<PreparedHTTPRequest | void>
    onResponse?: (result: Readonly<HTTPSuccess<unknown> | HTTPDownloadResult>, url: string) => MaybePromise<void>
    onError?: (failure: Readonly<HTTPFailure>, url: string) => MaybePromise<void>
}
