export class MFrontException<T = unknown> extends Error {
    override name = "MFrontException"

    errorDetails?: T

    setErrorDetails(details: T): this {
        this.errorDetails = details
        return this
    }
}

/*
Usage examples (TypeScript)

// tag::mfront-exception[]
import { MFrontException } from "mfront-core"

// Throw a simple error when a required service is missing.
function requireClient<T>(client: T | undefined): T {
    if (client === undefined) {
        throw new MFrontException("HTTP client is missing")
    }
    return client
}

// Attach structured details that a form can use to highlight a field.
type ValidationDetails = { field: string; reason: string }

const invalidEmail = new MFrontException<ValidationDetails>("Validation failed")
    .setErrorDetails({ field: "email", reason: "Invalid email address" })

const field = invalidEmail.errorDetails?.field

// Preserve the original error when adding context.
function parseSettings(json: string): unknown {
    try {
        return JSON.parse(json)
    } catch (cause) {
        throw new MFrontException("Cannot parse settings", { cause })
    }
}

// Use a subclass when callers need to distinguish validation failures.
class ValidationException extends MFrontException<ValidationDetails> {
    override name = "ValidationException"
}

const missingName = new ValidationException("Validation failed")
    .setErrorDetails({ field: "name", reason: "Required" })
// end::mfront-exception[]
*/
