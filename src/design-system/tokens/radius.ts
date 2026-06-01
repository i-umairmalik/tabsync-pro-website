/** Base: 0.625rem (10px). Derived values mirror the shadcn/tailwind scale. */
export const radius = {
  base: '0.625rem',                    // 10px
  sm: 'calc(0.625rem - 4px)',          // 6px
  md: 'calc(0.625rem - 2px)',          // 8px
  lg: '0.625rem',                      // 10px
  xl: 'calc(0.625rem + 4px)',          // 14px

  // Landing-specific
  full: '9999px',
  '2xl': '1rem',   // 16px
  '3xl': '1.5rem', // 24px
} as const;

export type RadiusToken = keyof typeof radius;
