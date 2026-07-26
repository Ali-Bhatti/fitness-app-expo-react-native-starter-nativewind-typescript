import React from 'react'
import { Platform, View, useColorScheme } from 'react-native'
import Svg, { Circle, Path, Rect } from 'react-native-svg'

const iconBoxShadow = Platform.select({
    ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
    },
    android: { elevation: 0 },
})

type RepSetLogoProps = {
    /** Rendered size in px (square). Defaults to 80, same footprint as the old logo. */
    size?: number
    /** Force a variant; defaults to the system color scheme. */
    variant?: 'light' | 'dark'
}

/**
 * RepSet mark — overhead press silhouette.
 * light: gray tile, teal figure, green plates (matches in-app light UI)
 * dark:  teal tile, white figure, green bar ("Green lift")
 */
export default function RepSetLogo({ size = 80, variant }: RepSetLogoProps) {
    const scheme = useColorScheme()
    const v = variant ?? (scheme === 'dark' ? 'dark' : 'light')

    const tile = v === 'dark' ? '#0a7ea4' : '#F9FAFB'
    const tileStroke = v === 'dark' ? 'none' : '#E5E7EB'
    const figure = v === 'dark' ? '#ffffff' : '#0a7ea4'
    const bar = v === 'dark' ? '#22C55E' : '#0a7ea4'
    const plates = '#22C55E'

    return (
        <View className='mb-4' style={[iconBoxShadow, { width: size, height: size }]}>
            <Svg width={size} height={size} viewBox='0 0 130 130'>
                <Rect x='0' y='0' width='130' height='130' rx='28' fill={tile} stroke={tileStroke} strokeWidth='1' />
                <Rect x='20' y='34' width='90' height='8' rx='4' fill={bar} />
                <Rect x='27' y='24' width='10' height='28' rx='5' fill={plates} />
                <Rect x='93' y='24' width='10' height='28' rx='5' fill={plates} />
                <Circle cx='65' cy='56' r='9.5' fill={figure} />
                <Path d='M39 43 L59 69' stroke={figure} strokeWidth='7' strokeLinecap='round' fill='none' />
                <Path d='M91 43 L71 69' stroke={figure} strokeWidth='7' strokeLinecap='round' fill='none' />
                <Rect x='55' y='66' width='20' height='28' rx='10' fill={figure} />
                <Path d='M60 92 L53 113' stroke={figure} strokeWidth='7' strokeLinecap='round' fill='none' />
                <Path d='M70 92 L77 113' stroke={figure} strokeWidth='7' strokeLinecap='round' fill='none' />
            </Svg>
        </View>
    )
}
