export const theme = {
  colors: {
    bg: '#faf5ec',
    bgAlt: '#f3e8d6',
    surface: '#fffdf8',
    ink: '#24170e',
    inkMuted: '#5c4738',
    terracotta: '#8c2d19',
    terracottaDark: '#6d2010',
    terracottaSoft: '#f7e9e3',
    brass: '#a86b10',
    brassLight: '#e5b75d',
    leaf: '#1f6e43',
    leafDark: '#165231',
    border: '#e2d2ba',
    borderHover: '#d4b88d',
    footerBg: '#24170e',
    footerText: '#f4ead9',
    footerMuted: '#d6c5ad',
  },
  fonts: {
    serif: "'Lora', 'Noto Sans Tamil', Georgia, 'Times New Roman', serif",
    sans: "'Plus Jakarta Sans', 'Noto Sans Tamil', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    tamil: "'Noto Sans Tamil', 'Plus Jakarta Sans', system-ui, sans-serif",
  },
  radii: {
    sm: '8px',
    md: '14px',
    lg: '20px',
  },
  shadows: {
    sm: '0 2px 10px rgba(36, 23, 14, 0.06)',
    md: '0 10px 28px rgba(36, 23, 14, 0.09)',
    whatsapp: '0 4px 14px rgba(31, 110, 67, 0.22)',
  },
  layout: {
    containerMax: '1140px',
    headerHeight: '76px',
  },
} as const;

export type AppTheme = typeof theme;

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  export interface DefaultTheme extends AppTheme {}
}
