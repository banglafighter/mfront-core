export const EnvKey = {
    API_BASE_URL: "API_BASE_URL",
    ASSETS_BASE_URL: "ASSETS_BASE_URL",
} as const

type AppMetadata = {
    platform: "web" | "mobile"
    environment: string
    port: number
    buildDir: string
}

type PublicEnvironment = Readonly<Record<string, unknown>> & { __APP_CONFIG__?: AppMetadata }
declare const __APP_ENV__: PublicEnvironment | undefined

export function createEnv(values: PublicEnvironment) {
    function get(key: string): string | undefined {
        if (key === "__APP_CONFIG__" || !Object.hasOwn(values, key)) {
            return undefined
        }
        const value = values[key]
        if (value !== undefined && typeof value !== "string") {
            throw new TypeError("Expected a string for " + key)
        }
        return value
    }

    function required(key: string): string {
        const value = get(key)
        if (value === undefined || value.trim() === "") {
            throw new Error("Missing required environment value: " + key)
        }
        return value
    }

    function number(key: string, fallback: number): number {
        const value = get(key)
        if (value === undefined) {
            return fallback
        }
        const parsed = Number(value)
        if (value.trim() === "" || !Number.isFinite(parsed)) {
            throw new TypeError("Invalid number for " + key)
        }
        return parsed
    }

    function boolean(key: string, fallback: boolean): boolean {
        const value = get(key)?.trim().toLowerCase()
        if (value === undefined) {
            return fallback
        }
        if (value === "true" || value === "1") {
            return true
        }
        if (value === "false" || value === "0") {
            return false
        }
        throw new TypeError("Invalid boolean for " + key)
    }

    function json<T>(key: string, validate: (value: unknown) => value is T, fallback: T): T {
        const value = get(key)
        if (value === undefined) {
            return fallback
        }
        let parsed: unknown
        try {
            parsed = JSON.parse(value)
        } catch {
            throw new TypeError("Invalid JSON for " + key)
        }
        if (!validate(parsed)) {
            throw new TypeError("Unexpected JSON structure for " + key)
        }
        return parsed
    }

    return {
        get,
        has: (key: string) => get(key) !== undefined,
        required,
        string: (key: string, fallback: string) => get(key) ?? fallback,
        number,
        boolean,
        json,
        app: values.__APP_CONFIG__,
    } as const
}

export const env = createEnv(typeof __APP_ENV__ === "undefined" ? {} : __APP_ENV__)

/*
// tag::environment[]
import { env, EnvKey } from "mfront"

const apiBaseUrl = env.string(EnvKey.API_BASE_URL, "/api")
const name = env.string("APPLICATION_NAME", "Bookstore")
const reviews = env.boolean("ENABLE_REVIEWS", true)
const limit = env.number("CART_LIMIT", 20)
const platform = env.app?.platform ?? "web"

function isList(value: unknown): value is string[] {
    return Array.isArray(value) && value.every(item => typeof item === "string")
}

const categories = env.json("CATEGORIES", isList, [])
// end::environment[]
*/
