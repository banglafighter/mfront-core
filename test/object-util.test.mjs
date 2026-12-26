import assert from "node:assert/strict"
import { test } from "node:test"
import { ObjectUtil } from "mfront-core"

test("defaults fill missing and undefined fields without changing either input", () => {
    const defaults = Object.freeze({ theme: "light", autoHide: true, timeout: 5000, title: "Hi", icon: "info", position: "top" })
    const input = Object.freeze({ theme: undefined, autoHide: false, timeout: 0, title: "", icon: null, extra: 1, unused: undefined })
    assert.deepEqual(ObjectUtil.withDefaults(input, defaults), {
        theme: "light", autoHide: false, timeout: 0, title: "", icon: null, position: "top", extra: 1
    })
})

test("pick and omit return shallow copies and support numeric and symbol keys", () => {
    const key = Symbol()
    const item = Object.freeze({ 1: "one", [key]: {}, name: "Asha" })
    const selected = ObjectUtil.pick(item, [1, key])
    assert.deepEqual(selected, { 1: "one", [key]: {} })
    assert.equal(selected[key], item[key])
    assert.deepEqual(ObjectUtil.omit(item, [1, key]), { name: "Asha" })
})

test("filters distinguish null from undefined and preserve falsy values", () => {
    const item = Object.freeze({ a: 0, b: false, c: "", d: undefined, e: null })
    assert.deepEqual(ObjectUtil.removeUndefined(item), { a: 0, b: false, c: "", e: null })
    assert.deepEqual(ObjectUtil.removeNullish(item), { a: 0, b: false, c: "" })
})

test("ownership includes hidden keys while emptiness considers only enumerable own keys", () => {
    const item = Object.create({ inherited: true })
    Object.defineProperty(item, "hidden", { value: undefined })
    assert.equal(ObjectUtil.hasOwn(item, "hidden"), true)
    assert.equal(ObjectUtil.hasOwn(item, "inherited"), false)
    assert.equal(ObjectUtil.isEmpty(item), true)
    assert.deepEqual(ObjectUtil.pick(item, ["hidden", "inherited"]), {})
    item[Symbol()] = 1
    assert.equal(ObjectUtil.isEmpty(item), false)
})

test("plain objects include dictionaries and exclude class instances", () => {
    assert.equal(ObjectUtil.isPlainObject({}), true)
    assert.equal(ObjectUtil.isPlainObject(Object.create(null)), true)
    for (const value of [null, undefined, [], new Date(), new class Student {}, 1]) {
        assert.equal(ObjectUtil.isPlainObject(value), false)
    }
})

test("special property names remain ordinary data", () => {
    const input = { ["__proto__"]: { theme: "dark" }, hasOwnProperty: false }
    const result = ObjectUtil.withDefaults(input, {})
    assert.equal(Object.getPrototypeOf(result), Object.prototype)
    assert.equal(ObjectUtil.hasOwn(result, "__proto__"), true)
    assert.deepEqual(result, input)
})
