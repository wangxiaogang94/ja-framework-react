export type ConfigType = {
  systemName: string
  title: string
  loginUrl: string
  logo?: string
  defaultTheme?: string
}

type WindowType = Window & { config: ConfigType }

/** 全局配置 window.config */
const globalConfig = (window as unknown as WindowType).config

if (import.meta.env.DEV && __DEV_MERGE_CONFIG__) {
  Object.assign(globalConfig, __DEV_MERGE_CONFIG__)
}

// TODO: 建议配置默认登录地址
// globalConfig.loginUrl ??= `http://ip:port`

export default globalConfig
