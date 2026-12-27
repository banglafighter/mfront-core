import type { HTTPRequest } from "./http-request.ts"
import type { HTTPFailure, HTTPSuccess } from "./http-response.ts"
import type { RawHTTPResponse } from "./http-exchange.ts"

type MaybePromise<T> = T | Promise<T>

export interface HTTPProcessor {
    prepare?(url: string, request: Readonly<HTTPRequest>): MaybePromise<HTTPRequest>
    process(response: RawHTTPResponse, request: Readonly<HTTPRequest>): MaybePromise<HTTPSuccess<unknown> | HTTPFailure>
}
