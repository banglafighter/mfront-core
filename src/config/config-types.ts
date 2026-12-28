import type { MConfig } from "./m-config.ts"

export type MAppConfig<T extends object> = T & MConfig

export type MStaticConfig<T extends object> = Readonly<T>

/*
// tag::custom-config[]
import type { MAppConfig, MStaticConfig } from "mfront"

type CalculatorSettings = { decimalPlaces: number; enableHistory: boolean }

const config: MAppConfig<CalculatorSettings> = {
    decimalPlaces: 2,
    enableHistory: false,
}

const title = config.defaultTitle ?? "Calculator" // "Calculator"

type CalculatorData = { operators: readonly string[] }
const data: MStaticConfig<CalculatorData> = { operators: ["+", "-"] }
// end::custom-config[]
*/
