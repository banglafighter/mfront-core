export class StringUtil {
    private constructor() {}

    private static splitCamel(value: string, separator: string): string {
        if (!value) {
            return ""
        }
        return value
            .replace(/([a-z])([A-Z0-9])/g, `$1${separator}$2`)
            .replace(/([0-9])([a-zA-Z])/g, `$1${separator}$2`)
            .toLowerCase()
    }

    static camelToKebab(value: string): string {
        return StringUtil.splitCamel(value, "-")
    }

    static camelToSnake(value: string): string {
        return StringUtil.splitCamel(value, "_")
    }

    static kebabToCamel(value: string): string {
        return value.replace(/-([a-zA-Z0-9])/g, (_, letter: string) => letter.toUpperCase())
    }

    static snakeToCamel(value: string): string {
        return value.replace(/_([a-zA-Z0-9])/g, (_, letter: string) => letter.toUpperCase())
    }

    static toHumanReadable(value: string): string {
        const text = value.replace(/[\s_.-]+/gu, " ").trim()
        const normalized = text.includes(" ") && text === text.toUpperCase() ? text.toLowerCase() : text
        return normalized
            .replace(/(\p{Lu})(?=\p{Lu}\p{Ll})/gu, "$1 ")
            .replace(/(\p{Ll})(?=\p{Lu})/gu, "$1 ")
            .replace(/([\p{L}\p{M}])(?=\p{N})|(\p{N})(?=\p{L})/gu, "$& ")
            .split(" ")
            .map(StringUtil.capitalize)
            .join(" ")
    }

    static capitalize(value: string): string {
        const first = value[Symbol.iterator]().next().value
        return first ? first.toUpperCase() + value.slice(first.length) : ""
    }

    static isBlank(value: string | null | undefined): boolean {
        return value == null || value.trim() === ""
    }

    static truncate(value: string, maxLength: number): string {
        if (!Number.isSafeInteger(maxLength) || maxLength < 0) {
            throw new RangeError("maxLength must be a non-negative safe integer")
        }
        if (maxLength === 0) {
            return ""
        }
        if (value.length <= maxLength) {
            return value
        }

        const segments = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value)
        let count = 0
        let cut = 0
        for (const { index } of segments) {
            if (count === maxLength) {
                return value.slice(0, cut) + "…"
            }
            cut = index
            count++
        }
        return value
    }
}

/*
Usage examples (TypeScript)

// tag::string-util[]
import { StringUtil } from "mfront-core"

const position = StringUtil.camelToKebab("topRight") // "top-right"
const positionKey = StringUtil.kebabToCamel("top-right") // "topRight"
const column = StringUtil.camelToSnake("studentId") // "student_id"
const field = StringUtil.snakeToCamel("student_id") // "studentId"
const heading = StringUtil.toHumanReadable("studentFirstName") // "Student First Name"
const title = StringUtil.toHumanReadable("exam_result.status") // "Exam Result Status"
const label = StringUtil.capitalize("student ID") // "Student ID"
const missing = StringUtil.isBlank("   ") // true
const preview = StringUtil.truncate("Hello World", 6) // "Hello…"
// end::string-util[]
*/
