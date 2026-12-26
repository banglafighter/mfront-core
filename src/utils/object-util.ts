type Filtered<T, Removed> = {
    [K in keyof T as Extract<T[K], Removed> extends never ? K : never]: T[K]
} & {
    [K in keyof T as Extract<T[K], Removed> extends never ? never : K]?: Exclude<T[K], Removed>
}

type WithDefaults<T, D> = Omit<Filtered<T, undefined>, keyof D> & {
    [K in keyof D]: K extends keyof T ? Exclude<T[K], undefined> | D[K] : D[K]
}

function enumerableKeys(value: object): (string | symbol)[] {
    return Reflect.ownKeys(value).filter(key => Object.prototype.propertyIsEnumerable.call(value, key))
}

function filterValues(value: object, keep: (item: unknown) => boolean): object {
    const entries = enumerableKeys(value).map(key => [key, Reflect.get(value, key)] as const)
    return Object.fromEntries(entries.filter(([, item]) => keep(item)))
}

export class ObjectUtil {
    private constructor() {}

    static withDefaults<T extends object, D extends object>(incoming: T, defaults: D): WithDefaults<T, D> {
        return { ...defaults, ...ObjectUtil.removeUndefined(incoming) } as WithDefaults<T, D>
    }

    static isEmpty(value: object): boolean {
        return enumerableKeys(value).length === 0
    }

    static isPlainObject(value: unknown): value is Record<PropertyKey, unknown> {
        if (value === null || typeof value !== "object") {
            return false
        }
        const prototype = Object.getPrototypeOf(value)
        return prototype === null || prototype === Object.prototype
    }

    static pick<T extends object, K extends keyof T>(value: T, keys: readonly K[]): Pick<T, K> {
        const selected = keys.filter(key => Object.prototype.propertyIsEnumerable.call(value, key))
        return Object.fromEntries(selected.map(key => [key, value[key]])) as Pick<T, K>
    }

    static omit<T extends object, K extends keyof T>(value: T, keys: readonly K[]): Omit<T, K> {
        const result = { ...value }
        for (const key of keys) {
            delete result[key]
        }
        return result
    }

    static removeUndefined<T extends object>(value: T): Filtered<T, undefined> {
        return filterValues(value, item => item !== undefined) as Filtered<T, undefined>
    }

    static removeNullish<T extends object>(value: T): Filtered<T, null | undefined> {
        return filterValues(value, item => item !== null && item !== undefined) as Filtered<T, null | undefined>
    }

    static hasOwn(value: object, key: PropertyKey): boolean {
        return Object.hasOwn(value, key)
    }
}

/*
Usage examples (TypeScript)

// tag::object-util[]
import { ObjectUtil } from "mfront-core"

const defaults = { theme: "light", autoHide: true, timeout: 5000 }
const settings = ObjectUtil.withDefaults({ theme: undefined, autoHide: false }, defaults)
// { theme: "light", autoHide: false, timeout: 5000 }

const student = { id: 12, name: "Asha", email: null, phone: undefined }
const summary = ObjectUtil.pick(student, ["id", "name"]) // { id: 12, name: "Asha" }
const contact = ObjectUtil.omit(student, ["id", "name"]) // { email: null, phone: undefined }
const defined = ObjectUtil.removeUndefined(contact) // { email: null }
const filled = ObjectUtil.removeNullish(contact) // {}

ObjectUtil.isEmpty(filled) // true
ObjectUtil.isPlainObject(student) // true
ObjectUtil.hasOwn(student, "phone") // true
// end::object-util[]
*/
