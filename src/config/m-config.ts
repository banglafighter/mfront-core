export interface MConfig {
    apiBaseUrl?: string
    assetsBaseUrl?: string
    mobileBreakpoint?: number
    desktopBreakpoint?: number
    defaultTitle?: string
}

export type MAppConfig<T extends object> = MConfig & T

export type MStaticConfig<T = object> = Readonly<T>
