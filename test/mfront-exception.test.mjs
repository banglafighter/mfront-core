import assert from "node:assert/strict"
import { test } from "node:test"
import { MFrontException } from "mfront-core"

test("MFrontException retains native Error defaults", () => {
    const error = new MFrontException()
    assert.ok(error instanceof Error)
    assert.equal(error.name, "MFrontException")
    assert.equal(error.message, "")
    assert.equal(error.errorDetails, undefined)
})

test("setting details preserves identity, message and cause", () => {
    const cause = new Error("Invalid JSON")
    const error = new MFrontException("Cannot parse settings", { cause })
    const details = { field: "settings" }
    assert.equal(error.setErrorDetails(details), error)
    assert.equal(error.errorDetails, details)
    assert.equal(error.message, "Cannot parse settings")
    assert.equal(error.cause, cause)
})

test("chaining preserves the subclass and its name", () => {
    class ValidationException extends MFrontException {
        name = "ValidationException"
    }

    const error = new ValidationException("Required").setErrorDetails({ field: "name" })
    assert.ok(error instanceof ValidationException)
    assert.ok(error instanceof MFrontException)
    assert.equal(error.name, "ValidationException")
})
