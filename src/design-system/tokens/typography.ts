export const typography = {
  fontSans: "'Inter', sans-serif",
  fontSerif: 'Georgia, serif',
  fontMono: 'Menlo, monospace',

  // Weights
  weightNormal: 400,
  weightMedium: 500,
  weightSemibold: 600,
  weightBold: 700,
  weightExtrabold: 800,
  weightBlack: 900,

  // Scale used on the landing page
  sizeXxs: '10px',
  sizeXs: '11px',
  sizeSm: '12px',
  sizeBase: '14px',
  sizeMd: '16px',
  sizeLg: '18px',
  sizeXl: '24px',
  size2xl: '32px',
  size3xl: '36px',
  size4xl: '48px',
  size5xl: '60px',
  size6xl: '72px',

  // Tracking
  trackingWidest: '0.1em',
  trackingNormal: '0em',

  // Line heights
  lineRelaxed: '1.625',
  lineSnug: '1.375',
  lineTight: '1.05',
} as const;

export type TypographyToken = keyof typeof typography;
