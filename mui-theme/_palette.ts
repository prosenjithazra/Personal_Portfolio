import { Palette } from '@mui/material';

export const palette = (mode: Palette['mode']): Palette => {
  const whiteColor = '#FFF';
  
  // Digital Vanguard Colors
  const primaryColor = '#6366F1';     // Iris / Indigo
  const secondaryColor = '#22D3EE';   // Electric Cyan
  const tertiaryColor = '#B95F00';    // Copper Orange
  const neutralBgColor = '#0F172A';    // Deep Slate Blue (Neutral)
  const mainBgColor = '#070a13';       // Dark Space Black Background
  
  const textPrimaryColor = '#F8FAFC';  // Off-white slate
  const textSecondaryColor = '#94A3B8'; // Cool grey slate

  const hexWithOpacity = (hex: string, opacity: number) => {
    const alpha = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, '0');

    return `${hex}${alpha}`;
  };

  return {
    customColors: {
      dark: '#070a13',
      main: primaryColor,
      light: textSecondaryColor,
      lightPaperBg: whiteColor,
      darkPaperBg: neutralBgColor,
      bodyBg: mainBgColor,
      trackBg: '#1E293B',
      avatarBg: '#334155',
      tableHeaderBg: '#1E293B',
      placeText: '#64748B',
      headerBg: '#070a13',
      footerBg: '#070a13',
      textColor: '#CBD5E1',
      lightGreen: secondaryColor,
      lightYellow: tertiaryColor,
      lightOrange: '#F97316',
      orangeText: tertiaryColor,
      lightGray: '#475569',
      lightCream: '#0F172A',
      lightGrey: '#1E293B',
      greyLightBg: '#0F172A'
    },
    mode: mode,
    common: {
      black: '#000',
      white: whiteColor,
    },
    primary: {
      light: '#818CF8',
      main: primaryColor,
      dark: '#4F46E5',
      contrastText: whiteColor,
    },
    secondary: {
      light: '#67E8F9',
      main: secondaryColor,
      dark: '#0891B2',
      contrastText: whiteColor,
    },
    error: {
      light: '#F87171',
      main: '#EF4444',
      dark: '#DC2626',
      contrastText: whiteColor,
    },
    warning: {
      light: '#FCD34D',
      main: '#F59E0B',
      dark: '#D97706',
      contrastText: whiteColor,
    },
    info: {
      light: '#38BDF8',
      main: '#0EA5E9',
      dark: '#0284C7',
      contrastText: whiteColor,
    },
    success: {
      light: '#4ADE80',
      main: '#22C55E',
      dark: '#16A34A',
      contrastText: whiteColor,
    },
    grey: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#1E293B',
      900: '#0F172A',
      A100: '#F1F5F9',
      A200: '#E2E8F0',
      A400: '#94A3B8',
      A700: '#334155',
    },
    text: {
      primary: textPrimaryColor,
      secondary: textSecondaryColor,
      disabled: hexWithOpacity(textPrimaryColor, 0.38),
    },
    divider: hexWithOpacity(textSecondaryColor, 0.15),
    background: {
      paper: neutralBgColor,
      default: mainBgColor,
    },
    action: {
      active: hexWithOpacity(textPrimaryColor, 0.54),
      hover: hexWithOpacity(textPrimaryColor, 0.04),
      selected: hexWithOpacity(textPrimaryColor, 0.08),
      selectedOpacity: 0.08,
      disabled: hexWithOpacity(textPrimaryColor, 0.26),
      disabledBackground: hexWithOpacity(textPrimaryColor, 0.12),
      focus: hexWithOpacity(textPrimaryColor, 0.12),
    },
  } as Palette;
};
