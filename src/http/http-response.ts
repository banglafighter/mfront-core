import type { HTTPHeaders, HTTPPagination } from "./http-types.ts"

export interface HTTPError {
    type: "network" | "timeout" | "cancelled" | "http" | "serialization" | "interceptor" | "business" | "unknown"
    message: string
    cause?: unknown
}

interface HTTPResultBase<TMeta> {
    statusCode: number
    headers: HTTPHeaders
    message?: string
    metadata?: TMeta
    raw?: unknown
}

export interface HTTPSuccess<TData, TMeta = unknown> extends HTTPResultBase<TMeta> {
    isSuccess: true
    kind: "data"
    data: TData
    pagination?: HTTPPagination
}

export interface HTTPFailure<TMeta = unknown> extends HTTPResultBase<TMeta> {
    isSuccess: false
    kind: "error"
    error: HTTPError
    fieldErrors?: Record<string, string>
}

export interface HTTPDownload {
    name: string
    contentType: string
    size: number
}

export interface HTTPDownloadResult<TMeta = unknown> extends HTTPResultBase<TMeta> {
    isSuccess: true
    kind: "download"
    file: HTTPDownload
}

export type HTTPResult<TData = unknown, TMeta = unknown> = HTTPSuccess<TData, TMeta> | HTTPFailure<TMeta> | HTTPDownloadResult<TMeta>
