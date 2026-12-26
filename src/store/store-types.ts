export type StoreUpdate<T> = Partial<T> | ((state: T) => Partial<T>)
type Listener<T> = (current: T, previous: T) => void

export interface StoreStorage {
    getItem(name: string): string | null
    setItem(name: string, value: string): void
    removeItem(name: string): void
}

export interface StoreOptions<T extends object> {
    devtools?: boolean
    persist?: {
        name: string
        fields?: readonly (keyof T & string)[]
        storage?: StoreStorage
    }
}

export interface Store<T extends object> {
    <U>(selector: (state: T) => U): U
    get(): T
    set(update: StoreUpdate<T>): void
    reset(): void
    subscribe(listener: Listener<T>): () => void
    subscribe<U>(selector: (state: T) => U, listener: Listener<U>): () => void
}

export type StoreInitializer<T extends object> = (set: Store<T>["set"], get: Store<T>["get"]) => T
