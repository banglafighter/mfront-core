import { MFrontException } from "mfront-core"

type Details = { field: string; reason: string }

function verifyTypes(error: MFrontException, validation: MFrontException<Details>) {
    // @ts-expect-error Default details must be narrowed before reading a field.
    error.errorDetails.field

    const field: string | undefined = validation.errorDetails?.field
    // @ts-expect-error A validation error requires a reason.
    validation.setErrorDetails({ field: "email" })

    class FieldError extends MFrontException<Details> {
        readonly kind = "field"
    }
    const specific: FieldError = new FieldError().setErrorDetails({ field: "email", reason: "Required" })
    return { field, specific }
}
