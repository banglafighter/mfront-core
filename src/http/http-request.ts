import type { HTTPHeaders, HTTPMethod, HTTPParams, HTTPProgress, HTTPResponseType, PlatformInstance } from "./http-types.ts"

type FormValue = string | number | boolean | null | undefined | PlatformInstance<"Blob">
export type HTTPFormData = PlatformInstance<"FormData"> | Readonly<Record<string, FormValue | readonly FormValue[]>>

export type HTTPPayload<TJson = unknown, TForm extends object = HTTPFormData> =
    | { json: TJson; data?: never }
    | { data: TForm; json?: never }
    | { json?: never; data?: never }

export interface HTTPRequestOptions {
    method?: HTTPMethod
    params?: HTTPParams
    headers?: HTTPHeaders
    baseURL?: string
    timeout?: number
    signal?: PlatformInstance<"AbortSignal">
    responseType?: HTTPResponseType
    download?: boolean | string
    showLoader?: boolean
    onUploadProgress?: (progress: HTTPProgress) => void
    onDownloadProgress?: (progress: HTTPProgress) => void
}

export type HTTPRequest<TJson = unknown, TForm extends object = HTTPFormData> = HTTPRequestOptions & HTTPPayload<TJson, TForm>
