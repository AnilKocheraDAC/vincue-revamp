// VINCUE Design System Theme
export const vincueTheme = {
  colors: {
    // Primary Brand Colors
    primary: '#f90746',          // VinCue Red
    primaryDark: '#d10540',      // Darker red for gradients
    
    // Supporting Colors
    black: '#323232',            // Primary text, headings
    white: '#f9f9f9',           // Backgrounds, cards, contrast
    blue: '#a1e2f4',            // Secondary actions, save buttons
    lightGray: '#e9e9e9',       // Borders, dividers, inactive states
    darkGray: '#a4a4a7',        // Secondary text, placeholders
    
    // Status Colors
    success: '#28a745',
    warning: '#ffc107',
    error: '#dc3545',
    info: '#17a2b8',
    
    // Background Colors
    background: '#ffffff',
    backgroundLight: '#f8f9fa',
    backgroundDark: '#343a40',
    
    // Text Colors
    textPrimary: '#323232',
    textSecondary: '#a4a4a7',
    textWhite: '#ffffff',
    
    // Border Colors
    border: '#e9e9e9',
    borderActive: '#f90746',
  },
  
  fonts: {
    // Primary Typeface: Druk (fallback to system fonts)
    primary: 'Druk, "Bebas Neue", "Oswald", "Arial Black", sans-serif',
    
    // Secondary Typeface: Inter
    secondary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  
  fontSizes: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
  },
  
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  
  lineHeights: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
  
  spacing: {
    0: '0',
    1: '0.25rem',   // 4px
    2: '0.5rem',    // 8px
    3: '0.75rem',   // 12px
    4: '1rem',      // 16px
    5: '1.25rem',   // 20px
    6: '1.5rem',    // 24px
    8: '2rem',      // 32px
    10: '2.5rem',   // 40px
    12: '3rem',     // 48px
    16: '4rem',     // 64px
  },
  
  borderRadius: {
    none: '0',
    sm: '0.125rem',   // 2px
    base: '0.5rem',   // 8px
    md: '0.5rem',     // 8px
    lg: '0.75rem',    // 12px
    xl: '1rem',       // 16px
    full: '9999px',
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 2px 10px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },
  
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
  },
  
  transitions: {
    fast: '0.1s ease',
    base: '0.2s ease',
    slow: '0.3s ease',
  },
  
  gradients: {
    primary: 'linear-gradient(135deg, #f90746 0%, #d10540 100%)',
    subtle: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
  },
};