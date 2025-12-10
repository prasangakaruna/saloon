/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    link: tintColorLight,
    headerBackgroundHome: '#A1CEDC',
    headerBackgroundExplore: '#D0D0D0',
    iconGray: '#808080',
    // Welcome/Onboarding colors - Teal/Green theme
    welcomeBackground: '#0D4D4A',
    welcomeCardBackground: '#1A7F7A',
    welcomeCardPressed: '#26A69A',
    welcomePrimaryButton: '#4ECDC4',
    welcomePrimaryButtonText: '#FFFFFF',
    welcomeText: '#FFFFFF',
    welcomeCardDescription: '#B2E5E0',
    welcomeDivider: '#B0B0B0',
    welcomeImageOverlay: 'rgba(13, 77, 74, 0.4)',
    // Onboarding colors (legacy)
    onboardingBackground: '#330033',
    onboardingCardBackground: '#4A004A',
    primaryButton: '#FF007F',
    primaryButtonText: '#FFFFFF',
    cardDescription: '#E0B0FF',
    // Input colors
    inputBackground: '#4A004A',
    inputBorder: '#6B006B',
    inputText: '#FFFFFF',
    inputPlaceholder: '#B080B0',
    inputError: '#FF4444',
    // Home screen colors - using existing teal/green theme
    homeBackground: '#0D4D4A',
    homePrimaryAccent: '#4ECDC4',
    homeCardBackground: '#1A7F7A',
    homeTextPrimary: '#FFFFFF',
    homeTextSecondary: '#B2E5E0',
    homeRatingGold: '#FFD700',
    homeSearchBackground: '#1A7F7A',
    homeCategorySelected: '#4ECDC4',
    homeCategoryUnselected: '#1A7F7A',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    link: tintColorDark,
    headerBackgroundHome: '#1D3D47',
    headerBackgroundExplore: '#353636',
    iconGray: '#808080',
    // Welcome/Onboarding colors - Teal/Green theme
    welcomeBackground: '#0D4D4A',
    welcomeCardBackground: '#1A7F7A',
    welcomeCardPressed: '#26A69A',
    welcomePrimaryButton: '#4ECDC4',
    welcomePrimaryButtonText: '#FFFFFF',
    welcomeText: '#FFFFFF',
    welcomeCardDescription: '#B2E5E0',
    welcomeDivider: '#B0B0B0',
    welcomeImageOverlay: 'rgba(13, 77, 74, 0.4)',
    // Onboarding colors (legacy)
    onboardingBackground: '#330033',
    onboardingCardBackground: '#4A004A',
    primaryButton: '#FF007F',
    primaryButtonText: '#FFFFFF',
    cardDescription: '#E0B0FF',
    // Input colors
    inputBackground: '#4A004A',
    inputBorder: '#6B006B',
    inputText: '#FFFFFF',
    inputPlaceholder: '#B080B0',
    inputError: '#FF4444',
    // Home screen colors - using existing teal/green theme
    homeBackground: '#0D4D4A',
    homePrimaryAccent: '#4ECDC4',
    homeCardBackground: '#1A7F7A',
    homeTextPrimary: '#FFFFFF',
    homeTextSecondary: '#B2E5E0',
    homeRatingGold: '#FFD700',
    homeSearchBackground: '#1A7F7A',
    homeCategorySelected: '#4ECDC4',
    homeCategoryUnselected: '#1A7F7A',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
