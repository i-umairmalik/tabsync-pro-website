export const shadows = {
  // Light mode shadows
  '2xs': '0 1px 2px 0 rgba(0,0,0,.05)',
  xs: '0 1px 3px 0 rgba(0,0,0,.07)',
  sm: '0 1px 3px 0 rgba(0,0,0,.07), 0 1px 2px -1px rgba(0,0,0,.07)',
  base: '0 4px 6px -1px rgba(0,0,0,.07), 0 2px 4px -2px rgba(0,0,0,.07)',
  md: '0 10px 15px -3px rgba(0,0,0,.07), 0 4px 6px -4px rgba(0,0,0,.07)',
  lg: '0 20px 25px -5px rgba(0,0,0,.07), 0 8px 10px -6px rgba(0,0,0,.07)',
  xl: '0 25px 50px -12px rgba(0,0,0,.12)',
  '2xl': '0 25px 50px -12px rgba(0,0,0,.20)',

  // Dark mode shadows
  dark2xs: '0 1px 2px 0 rgba(0,0,0,.3)',
  darkXs: '0 1px 3px 0 rgba(0,0,0,.3)',
  darkSm: '0 1px 3px 0 rgba(0,0,0,.3), 0 1px 2px -1px rgba(0,0,0,.3)',
  darkBase: '0 4px 6px -1px rgba(0,0,0,.3), 0 2px 4px -2px rgba(0,0,0,.3)',
  darkMd: '0 10px 15px -3px rgba(0,0,0,.3), 0 4px 6px -4px rgba(0,0,0,.3)',
  darkLg: '0 20px 25px -5px rgba(0,0,0,.3), 0 8px 10px -6px rgba(0,0,0,.3)',
  darkXl: '0 25px 50px -12px rgba(0,0,0,.5)',
  dark2xl: '0 25px 50px -12px rgba(0,0,0,.7)',

  // Landing-specific glow shadows
  primaryGlow: '0 0 20px rgba(0, 212, 170, 0.15), 0 0 40px rgba(0, 212, 170, 0.05)',
  primaryButton: '0 10px 30px rgba(0,212,170,0.3)',
  heroDashboard: '0 0 80px rgba(0,212,170,0.12), 0 40px 80px rgba(0,0,0,0.5)',
} as const;

export type ShadowToken = keyof typeof shadows;
