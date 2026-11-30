import { APP_BRAND_NAME, brandUtils, DEFAULT_BRAND_LOGOS, isNil, PlatformThemeColors } from '@activepieces/shared'
import tinycolor from 'tinycolor2'

function generateColorVariations(defaultColor: string) {
    const defaultColorObj = tinycolor(defaultColor)

    const darkColor = defaultColorObj.clone().darken(2)
    const baseLight = tinycolor('#ffffff')
    const lightColor = tinycolor
        .mix(baseLight, defaultColorObj.toHex(), 12)
        .toHexString()
    const mediumColor = defaultColorObj.clone().lighten(26)

    return {
        default: defaultColorObj.toHexString(),
        dark: darkColor.toHexString(),
        light: lightColor,
        medium: mediumColor.toHexString(),
    }
}

function generateSelectionColor(defaultColor: string) {
    const defaultColorObj = tinycolor(defaultColor)
    const lightColor = defaultColorObj.lighten(8)
    return lightColor.toHexString()
}

export function generateTheme({
    primaryColor,
    fullLogoUrl,
    favIconUrl,
    logoIconUrl,
    websiteName,
    themeColors,
}: {
    primaryColor: string
    fullLogoUrl: string
    favIconUrl: string
    logoIconUrl: string
    websiteName: string
    themeColors?: PlatformThemeColors
}) {
    const primary = generateColorVariations(primaryColor)
    return {
        websiteName,
        colors: {
            avatar: themeColors?.avatar ?? '#515151',
            'blue-link': themeColors?.['blue-link'] ?? '#1890ff',
            danger: themeColors?.danger ?? '#f94949',
            primary: {
                default: primary.default,
                dark: themeColors?.primary?.dark ?? primary.dark,
                light: themeColors?.primary?.light ?? primary.light,
                medium: themeColors?.primary?.medium ?? primary.medium,
            },
            warn: {
                default: themeColors?.warn?.default ?? '#f78a3b',
                light: themeColors?.warn?.light ?? '#fff6e4',
                dark: themeColors?.warn?.dark ?? '#cc8805',
            },
            success: {
                default: themeColors?.success?.default ?? '#14ae5c',
                light: themeColors?.success?.light ?? '#3cad71',
            },
            selection: themeColors?.selection ?? generateSelectionColor(primaryColor),
        },
        statusColors: themeColors?.status ?? {},
        logos: {
            fullLogoUrl,
            favIconUrl,
            logoIconUrl,
        },
    }
}

export function resolveBrandLogoUrl({ url, fallback }: { url: string | null | undefined, fallback: string }): string {
    if (isNil(url) || url.length === 0 || brandUtils.isLegacyActivepiecesBrandLogo(url)) {
        return fallback
    }
    return url
}

export function resolveBrandName(name: string | null | undefined): string {
    if (isNil(name) || name.trim().length === 0 || name.trim().toLowerCase() === 'activepieces') {
        return defaultTheme.websiteName
    }
    return name
}

function getDefaultBrandName(): string {
    const configured = process.env.AP_BRAND_NAME?.trim()
    return configured && configured.length > 0 ? configured : APP_BRAND_NAME
}

export const defaultTheme = generateTheme({
    primaryColor: '#6e41e2',
    websiteName: getDefaultBrandName(),
    ...DEFAULT_BRAND_LOGOS,
})
