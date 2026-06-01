export const colors = {
  // Brand primary — teal
  primary: 'hsl(162 85% 40%)',
  primaryDark: 'hsl(162 85% 43%)',
  primaryForeground: 'hsl(0 0% 100%)',
  primaryForegroundDark: 'hsl(222 47% 7%)',

  // Accent palette used in features / testimonials / pricing
  teal: '#00d4aa',
  indigo: '#6366f1',
  orange: '#f97316',
  pink: '#ec4899',

  // Page backgrounds
  pageBase: '#060d18',
  pageCard: '#0d1929',
  pageCardAlt: '#080f1e',
  pageDeep: '#040a14',
  pageNavbar: 'rgba(10,18,32,0.85)',
  pageSection: 'rgba(255,255,255,0.015)',

  // Card / section surfaces
  cardGradientLight: 'linear-gradient(145deg, #0d1929 0%, #080f1e 100%)',
  cardGradientHighlight: 'linear-gradient(145deg, #0d2820 0%, #0a1e14 100%)',

  // Foreground text
  textWhite: '#ffffff',
  textSlate300: '#cbd5e1',
  textSlate400: '#94a3b8',
  textSlate500: '#64748b',
  textSlate600: '#475569',

  // Borders
  borderSubtle: 'rgba(255,255,255,0.05)',
  borderMid: 'rgba(255,255,255,0.10)',
  borderStrong: 'rgba(255,255,255,0.20)',

  // Design token CSS vars (for Tailwind)
  backgroundLight: 'hsl(220 20% 97%)',
  backgroundDark: 'hsl(222 47% 7%)',
  foregroundLight: 'hsl(222 47% 11%)',
  foregroundDark: 'hsl(213 27% 88%)',
  borderLight: 'hsl(220 15% 88%)',
  borderDark: 'hsl(220 20% 15%)',
  cardLight: 'hsl(0 0% 100%)',
  cardDark: 'hsl(222 35% 10%)',

  // Chart colors
  chart1: 'hsl(162 85% 40%)',
  chart2: 'hsl(221 83% 53%)',
  chart3: 'hsl(30 90% 55%)',
  chart4: 'hsl(280 65% 60%)',
  chart5: 'hsl(340 75% 55%)',
} as const;

export type ColorToken = keyof typeof colors;
