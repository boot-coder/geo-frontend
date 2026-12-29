function readFeatureFlag(
  name: string,
  value: string | undefined,
  defaultValue: boolean,
): boolean {
  if (value === undefined) {
    return defaultValue
  }

  if (value === 'true') {
    return true
  }

  if (value === 'false') {
    return false
  }

  throw new Error(`${name} must be set to "true" or "false".`)
}

function normalizeBaseUrl(value: string | undefined): string {
  return (value ?? '').replace(/\/+$/, '')
}

export const appConfig = {
  urls: {
    apiBaseUrl: normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL),
    mapTileBaseUrl: normalizeBaseUrl(import.meta.env.VITE_MAP_TILE_BASE_URL),
  },
  features: {
    home: readFeatureFlag('VITE_FEATURE_HOME', import.meta.env.VITE_FEATURE_HOME, true),
    login: readFeatureFlag('VITE_FEATURE_LOGIN', import.meta.env.VITE_FEATURE_LOGIN, true),
    registration: readFeatureFlag(
      'VITE_FEATURE_REGISTRATION',
      import.meta.env.VITE_FEATURE_REGISTRATION,
      false,
    ),
    dashboard: {
      enabled: readFeatureFlag(
        'VITE_FEATURE_DASHBOARD',
        import.meta.env.VITE_FEATURE_DASHBOARD,
        false,
      ),
      map: readFeatureFlag(
        'VITE_FEATURE_DASHBOARD_MAP',
        import.meta.env.VITE_FEATURE_DASHBOARD_MAP,
        false,
      ),
      layers: readFeatureFlag(
        'VITE_FEATURE_DASHBOARD_LAYERS',
        import.meta.env.VITE_FEATURE_DASHBOARD_LAYERS,
        false,
      ),
      analysis: readFeatureFlag(
        'VITE_FEATURE_DASHBOARD_ANALYSIS',
        import.meta.env.VITE_FEATURE_DASHBOARD_ANALYSIS,
        false,
      ),
    },
  },
  localization: {
    defaultLocale: 'en',
    fallbackLocale: 'en',
    supportedLocales: ['en'],
  },
} as const
