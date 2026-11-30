function isLegacyActivepiecesBrandLogo(url: string | null | undefined): boolean {
    return typeof url === 'string' && url.startsWith('https://cdn.activepieces.com/brand/')
}

export const brandUtils = {
    isLegacyActivepiecesBrandLogo,
}

export const APP_BRAND_NAME = 'surgged'

export const DEFAULT_BRAND_LOGOS = {
    fullLogoUrl: '/logo.svg',
    favIconUrl: '/logo.svg',
    logoIconUrl: '/logo.svg',
} as const
