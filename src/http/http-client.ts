import type { HTTPRequest } from "./http-request.ts"
import type { HTTPDownload, HTTPDownloadResult, HTTPError, HTTPFailure, HTTPResult, HTTPSuccess } from "./http-response.ts"

type CallbackResult = void | Promise<void>

export interface HTTPTask {
    readonly isPending: boolean
    readonly isCancelled: boolean
    cancel: () => void
}

export interface HTTPCallbacks<TData, TMeta = unknown> {
    onStart?: () => CallbackResult
    onSuccess?: (data: TData, response: HTTPSuccess<TData, TMeta>) => CallbackResult
    onError?: (error: HTTPError, response: HTTPFailure<TMeta>) => CallbackResult
    onDownload?: (file: HTTPDownload, response: HTTPDownloadResult<TMeta>) => CallbackResult
    onCancel?: () => CallbackResult
    onFinally?: () => CallbackResult
}

export type HTTPDownloadItem = string | ({ url: string; filename?: string; download?: never } & HTTPRequest)

export interface HTTPBatchOptions {
    signal?: HTTPRequest["signal"]
    concurrency?: number
    showLoader?: boolean
    onProgress?: (progress: { completed: number; total: number; percent: number }) => CallbackResult
    onComplete?: (summary: { completed: number; failed: number; results: readonly HTTPResult[] }) => CallbackResult
    onCancel?: () => CallbackResult
    onFinally?: () => CallbackResult
}

export interface HTTPClient {
    request<TData = unknown, TMeta = unknown>(url: string, options?: HTTPRequest): Promise<HTTPResult<TData, TMeta>>
    call<TData = unknown, TMeta = unknown>(url: string, options?: HTTPRequest & HTTPCallbacks<TData, TMeta>): HTTPTask
    download(files: readonly HTTPDownloadItem[], options?: HTTPBatchOptions): HTTPTask
}

/*
// tag::http-client[]
import type { HTTPClient } from "mfront"

type Student = { id: number; name: string }

function loadPage(http: HTTPClient, page: number, render: (rows: Student[], total: number) => void) {
    return http.call<Student[]>("/students", {
        params: { page, "per-page": 25, "sort-field": "name", "sort-order": "asc" },
        onSuccess: (rows, result) => {
            render(rows, result.pagination?.total ?? rows.length)
        },
    })
}

async function loadDetails(http: HTTPClient, id: number) {
    const result = await http.request<Student>("/students/" + id)
    if (result.kind === "data") {
        return result.data
    }
}
// end::http-client[]
*/
