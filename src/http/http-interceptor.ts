import type { HTTPDownloadResult, HTTPFailure, HTTPSuccess } from "./http-response.ts"
import type { HTTPTransportRequest } from "./http-transport.ts"

type MaybePromise<T> = T | Promise<T>

export interface HTTPInterceptor {
    onRequest?: (request: Readonly<HTTPTransportRequest>) => MaybePromise<HTTPTransportRequest | void>
    onResponse?: (result: Readonly<HTTPSuccess<unknown> | HTTPDownloadResult>, url: string) => MaybePromise<void>
    onError?: (failure: Readonly<HTTPFailure>, url: string) => MaybePromise<void>
}
