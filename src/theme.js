/**
 * LungCare Design System
 * Modern, Professional, and Calm Healthcare SaaS Theme
 */

const colors = {
  // Primary: Sophisticated Medical Blue
  primary: '#0F52BA', // Royal Blue
  primaryLight: '#E8F1FF',
  primaryDark: '#0A3D8A',
  
  // Secondary: Healing Teal
  secondary: '#0D9488', 
  secondaryLight: '#F0FDFA',
  secondaryDark: '#0F766E',

  // Neutrals: Clean & Calm
  background: '#F9FAFB', // Very light gray-blue
  surface: '#FFFFFF',
  text: '#111827', // Almost black for readability
  textSecondary: '#4B5563', // Soft gray for details
  muted: '#9CA3AF',
  border: '#E5E7EB',
  
  // Semantic
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Accent & Decoration
  accent: '#6366F1', // Indigo
  glass: 'rgba(255, 255, 255, 0.7)',
  gradient: 'linear-gradient(135deg, #0F52BA 0%, #0D9488 100%)',
  gradientSoft: 'linear-gradient(135deg, #E8F1FF 0%, #F0FDFA 100%)',
};

const typography = {
  fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,
  headingFont: `'Outfit', 'Inter', sans-serif`,
  
  sizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
  },

  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  }
};

const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
};

const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  premium: '0 12px 40px rgba(15, 82, 186, 0.08)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
};

const radii = {
  none: '0',
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  full: '9999px',
};

const transitions = {
  default: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  slow: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  fast: 'all 0.1s cubic-bezier(0.4, 0, 0.2, 1)',
};

const theme = {
  colors,
  typography,
  spacing,
  shadows,
  radii,
  transitions,
};

export default theme;
