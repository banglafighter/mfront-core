import { ObjectUtil } from "mfront-core"

function check(input: { theme?: string; autoHide?: boolean; id: number; email: string | null }) {
    const settings = ObjectUtil.withDefaults(input, { theme: "light", timeout: 5000 })
    const theme: string = settings.theme
    const timeout: number = settings.timeout
    const id: number = settings.id
    // @ts-expect-error No default was supplied for this optional field.
    const autoHide: boolean = settings.autoHide
    const email: string | undefined = ObjectUtil.removeNullish(input).email
    // @ts-expect-error Filtering undefined preserves null.
    const address: string = ObjectUtil.removeUndefined(input).email
    // @ts-expect-error Only known keys can be selected.
    ObjectUtil.pick(input, ["missing"])
    // @ts-expect-error Omitted keys are absent.
    ObjectUtil.omit(input, ["id"]).id
}
