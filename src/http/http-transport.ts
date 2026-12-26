import type { HTTPHeaders, HTTPMethod, PlatformInstance } from "./http-types.ts"
import type { HTTPRequestOptions } from "./http-request.ts"
import type { HTTPError } from "./http-response.ts"

export interface HTTPTransportRequest extends Omit<HTTPRequestOptions, "showLoader" | "download" | "method" | "isAbsoluteUrl"> {
    url: string
    method: HTTPMethod
    body?: string | PlatformInstance<"FormData">
}

export interface HTTPTransportResponse {
    statusCode: number
    headers: HTTPHeaders
    body: unknown
    error?: HTTPError
}

export interface HTTPTransport {
    execute(request: HTTPTransportRequest): Promise<HTTPTransportResponse>
}
