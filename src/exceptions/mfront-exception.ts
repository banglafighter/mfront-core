export class MFrontException<T = unknown> extends Error {
    override name = "MFrontException"

    errorDetails?: T

    setErrorDetails(details: T): this {
        this.errorDetails = details
        return this
    }
}
