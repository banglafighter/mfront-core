export interface MConfig {
    apiBaseUrl?: string
    assetsBaseUrl?: string
    mobileBreakpoint?: number
    desktopBreakpoint?: number
    defaultTitle?: string
}

/*
// tag::shared-config[]
import { env, EnvKey, type MConfig } from "mfront"

class AppConfig implements MConfig {
    apiBaseUrl = env.string(EnvKey.API_BASE_URL, "/api")
    currency = "BDT"
}

const settings = new AppConfig()
const currency = settings.currency // "BDT"
// end::shared-config[]
*/
