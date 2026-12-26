import { zustandAdapter } from "mfront-runtime"
import type { Store, StoreInitializer, StoreOptions, StoreUpdate } from "./store-types.ts"

function buildStore<T extends object>(initializer: StoreInitializer<T>, options: StoreOptions<T>) {
    const { create, createJSONStorage, devtools, persist, subscribeWithSelector } = zustandAdapter
    const bind = create<T>()
    const base = subscribeWithSelector<T>((set, get) => initializer(set, get))
    const config = options.persist
    if (!config) {
        return options.devtools ? bind(devtools(base)) : bind(base)
    }

    const { name, storage, fields } = config
    const selected = fields && new Set<string>(fields)
    const allows = (key: string) => !selected || selected.has(key)
    const persisted = persist(base, {
        name,
        ...(storage && { storage: createJSONStorage(() => storage) }),
        partialize: (state: T) => Object.fromEntries(Object.entries(state).filter(([key, value]) => allows(key) && typeof value !== "function")),
        merge(saved, current) {
            if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
                return current
            }
            const data = Object.entries(saved).filter(([key]) => allows(key) && typeof Reflect.get(current, key) !== "function")
            return { ...current, ...Object.fromEntries(data) }
        },
    })
    return options.devtools ? bind(devtools(persisted)) : bind(persisted)
}

export function createStore<T extends object>(initializer: StoreInitializer<T>, options: StoreOptions<T> = {}): Store<T> {
    const useStore = buildStore(initializer, options)
    function useSelector<U>(selector: (state: T) => U): U {
        return useStore(selector)
    }
    return Object.assign(useSelector, {
        get: useStore.getState,
        set: (update: StoreUpdate<T>) => {
            useStore.setState(update)
        },
        reset: () => {
            useStore.setState(useStore.getInitialState(), true)
        },
        subscribe: useStore.subscribe,
    })
}

/*
// tag::store[]
import { createStore } from "mfront"

type Counter = { count: number; increment: () => void }

const useCounter = createStore<Counter>(set => ({
    count: 0,
    increment: () => set(state => ({ count: state.count + 1 })),
}))

function CounterLabel() {
    const count = useCounter(state => state.count)
    return String(count)
}

const unsubscribe = useCounter.subscribe(state => state.count, (current, previous) => {
    console.log(previous, current)
})
useCounter.get().increment() // 0 1
useCounter.set({ count: 5 }) // 1 5
unsubscribe()
useCounter.reset() // count is 0
// end::store[]
*/
