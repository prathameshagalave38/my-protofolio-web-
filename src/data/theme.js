/**
 * Global Theme Constants and Configuration
 * Driven from the PRD spec.
 */
export const themeColors = {
  dark: {
    primaryBg: '#030712',      // Deep gray/black
    secondaryBg: '#111827',    // Slightly lighter gray
    primaryAccent: '#38BDF8',  // Sky blue
    secondaryAccent: '#2563EB',// Royal blue
    text: '#FFFFFF',
    secondaryText: '#94A3B8',
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#EF4444'
  },
  light: {
    primaryBg: '#F9FAFB',      // Soft off-white
    secondaryBg: '#FFFFFF',    // Pure white
    primaryAccent: '#0284C7',  // Richer blue for visibility
    secondaryAccent: '#1D4ED8',
    text: '#111827',
    secondaryText: '#4B5563',
    success: '#16A34A',
    warning: '#D97706',
    danger: '#DC2626'
  }
};

export const themeConfig = {
  defaultTheme: 'dark', // PRD favors Dark Mode as the primary aesthetic
  storageKey: 'prathamesh-portfolio-theme'
};
