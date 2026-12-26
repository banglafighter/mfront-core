import assert from "node:assert/strict"
import { test } from "node:test"
import { createStore } from "mfront-core"

function counter(set, get) {
    return {
        count: 0,
        label: "Count",
        increment: () => set(state => ({ count: state.count + 1 })),
        double: () => set({ count: get().count * 2 }),
    }
}

function memoryStorage() {
    const data = new Map()
    return {
        getItem: key => data.get(key) ?? null,
        setItem: (key, value) => data.set(key, value),
        removeItem: key => data.delete(key),
    }
}

test("actions, functional updates and resets stay local to each store", () => {
    const store = createStore(counter)
    const other = createStore(counter)
    store.get().increment()
    store.get().double()
    store.set(state => ({ count: state.count + 1 }))
    assert.equal(store.get().count, 3)
    assert.equal(other.get().count, 0)
    store.reset()
    assert.equal(store.get().count, 0)
    store.get().increment()
    assert.equal(store.get().count, 1)
})

test("selector listeners ignore unrelated changes and both listener forms detach", () => {
    const store = createStore(counter, { devtools: true })
    const labels = []
    const changes = []
    const stopAll = store.subscribe((current, previous) => labels.push([previous.label, current.label]))
    const stopCount = store.subscribe(state => state.count, (current, previous) => changes.push([previous, current]))
    store.set({ label: "Total" })
    store.get().increment()
    stopAll()
    store.reset()
    stopCount()
    store.set({ count: 9 })
    assert.deepEqual(labels, [["Count", "Total"], ["Total", "Total"]])
    assert.deepEqual(changes, [[0, 1], [1, 0]])
})

test("selective persistence applies on read, write and reset with DevTools enabled", () => {
    const storage = memoryStorage()
    const options = { devtools: true, persist: { name: "counter", fields: ["count"], storage } }
    storage.setItem("counter", JSON.stringify({ state: { count: 4, label: "Old" }, version: 0 }))
    const store = createStore(counter, options)
    assert.equal(store.get().label, "Count")
    assert.equal(store.get().count, 4)
    store.get().increment()
    assert.deepEqual(JSON.parse(storage.getItem("counter")).state, { count: 5 })
    const restored = createStore(counter, options)
    assert.equal(restored.get().count, 5)
    restored.reset()
    assert.equal(restored.get().count, 0)
    assert.equal(createStore(counter, options).get().count, 0)
})

test("saved values cannot replace actions and actions are never serialized", () => {
    const storage = memoryStorage()
    storage.setItem("total", JSON.stringify({ state: { increment: "stale", count: 2 } }))
    const store = createStore(counter, { persist: { name: "total", storage } })
    store.get().increment()
    assert.deepEqual(JSON.parse(storage.getItem("total")).state, { count: 3, label: "Count" })
})

test("browser persistence uses localStorage by default", t => {
    const storage = memoryStorage()
    const original = Object.getOwnPropertyDescriptor(globalThis, "window")
    t.after(() => {
        if (original) {
            Object.defineProperty(globalThis, "window", original)
        } else {
            delete globalThis.window
        }
    })
    Object.defineProperty(globalThis, "window", { configurable: true, value: { localStorage: storage } })
    const options = { persist: { name: "browser" } }
    createStore(counter, options).set({ count: 8 })
    assert.equal(createStore(counter, options).get().count, 8)
})
