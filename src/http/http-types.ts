export type HTTPMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS"
export type HTTPResponseType = "json" | "text" | "blob" | "arraybuffer"
export type HTTPHeaders = Readonly<Record<string, string>>
export type HTTPParam = string | number | boolean | null | undefined
export type HTTPParams = Readonly<Record<string, HTTPParam | readonly HTTPParam[]>>

export interface HTTPProgress {
    loaded: number
    total?: number
    percent?: number
}

export interface HTTPPagination {
    page: number
    itemPerPage: number
    total: number
    totalPage: number
}

// Resolve web platform types from the consumer without requiring DOM globals in core.
export type PlatformInstance<K extends string> = typeof globalThis extends Record<K, { prototype: infer T }> ? T : never
