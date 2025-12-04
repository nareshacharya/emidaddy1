export const themeColors = {
  light: {
    // Background colors
    bgPrimary: 'bg-white',
    bgSecondary: 'bg-slate-50',
    bgTertiary: 'bg-slate-100',
    
    // Text colors
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    textTertiary: 'text-slate-500',
    
    // Border colors
    borderPrimary: 'border-slate-200',
    borderSecondary: 'border-slate-300',
    
    // Brand colors
    brandPrimary: 'bg-blue-600',
    brandPrimaryHover: 'hover:bg-blue-700',
    brandText: 'text-blue-600',
    brandBorder: 'border-blue-600',
    
    // Accent colors
    accentOrange: 'bg-orange-600',
    accentOrangeHover: 'hover:bg-orange-700',
    accentOrangeText: 'text-orange-600',
    
    // Card colors
    cardBg: 'bg-white',
    cardBorder: 'border-slate-200',
    cardHover: 'hover:border-blue-600',
    
    // Input colors
    inputBg: 'bg-white',
    inputBorder: 'border-slate-300',
    inputFocus: 'focus:border-blue-600',
    
    // Header colors
    headerBg: 'bg-white/95',
    headerBorder: 'border-slate-200',
    
    // Gradient backgrounds
    gradientHero: 'bg-gradient-to-br from-slate-900 to-slate-800',
    gradientFeature: 'bg-gradient-to-br from-blue-600 to-blue-800',
    
    // Shadow
    shadow: 'shadow-lg',
    shadowSm: 'shadow-sm',
  },
  dark: {
    // Background colors
    bgPrimary: 'dark:bg-slate-900',
    bgSecondary: 'dark:bg-slate-800',
    bgTertiary: 'dark:bg-slate-700',
    
    // Text colors
    textPrimary: 'dark:text-slate-100',
    textSecondary: 'dark:text-slate-300',
    textTertiary: 'dark:text-slate-400',
    
    // Border colors
    borderPrimary: 'dark:border-slate-700',
    borderSecondary: 'dark:border-slate-600',
    
    // Brand colors
    brandPrimary: 'dark:bg-blue-500',
    brandPrimaryHover: 'dark:hover:bg-blue-600',
    brandText: 'dark:text-blue-400',
    brandBorder: 'dark:border-blue-500',
    
    // Accent colors
    accentOrange: 'dark:bg-orange-500',
    accentOrangeHover: 'dark:hover:bg-orange-600',
    accentOrangeText: 'dark:text-orange-400',
    
    // Card colors
    cardBg: 'dark:bg-slate-800',
    cardBorder: 'dark:border-slate-700',
    cardHover: 'dark:hover:border-blue-500',
    
    // Input colors
    inputBg: 'dark:bg-slate-800',
    inputBorder: 'dark:border-slate-600',
    inputFocus: 'dark:focus:border-blue-500',
    
    // Header colors
    headerBg: 'dark:bg-slate-900/95',
    headerBorder: 'dark:border-slate-700',
    
    // Gradient backgrounds
    gradientHero: 'dark:bg-gradient-to-br dark:from-slate-950 dark:to-slate-900',
    gradientFeature: 'dark:bg-gradient-to-br dark:from-blue-700 dark:to-blue-900',
    
    // Shadow
    shadow: 'dark:shadow-slate-900/50',
    shadowSm: 'dark:shadow-slate-900/30',
  }
};

export function getThemeClasses(lightClass: keyof typeof themeColors.light) {
  return `${themeColors.light[lightClass]} ${themeColors.dark[lightClass]}`;
}
