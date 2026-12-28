import type { ScalarValue } from "mfront-core"

type Accept<T extends ScalarValue> = T
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false
type Assert<T extends true> = T

type Allowed = Accept<"Bangladesh" | "" | 100 | 0 | false | true>
type ExactContract = Assert<Equal<ScalarValue, string | number | boolean>>

// @ts-expect-error Null is not a scalar value.
type RejectNull = Accept<null>
// @ts-expect-error Undefined is not a scalar value.
type RejectUndefined = Accept<undefined>
// @ts-expect-error Objects are not scalar values.
type RejectObject = Accept<{}>
// @ts-expect-error Arrays are not scalar values.
type RejectArray = Accept<[]>
