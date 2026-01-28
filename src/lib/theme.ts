export type Theme = 'light' | 'dark';

export interface ThemeColors {
  // Background colors
  background: string;
  surface: string;
  card: string;
  input: string;
  
  // Text colors
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  
  // Border colors
  border: string;
  borderLight: string;
  
  // Primary colors
  primary: string;
  primaryForeground: string;
  primaryHover: string;
  
  // Status colors
  success: string;
  successForeground: string;
  successBg: string;
  
  warning: string;
  warningForeground: string;
  warningBg: string;
  
  error: string;
  errorForeground: string;
  errorBg: string;
  
  // Neutral colors
  muted: string;
  mutedForeground: string;
  
  // Shadows
  shadow: string;
  shadowHover: string;
}

export const lightTheme: ThemeColors = {
  // Background
  background: 'hsl(0 0% 100%)',
  surface: 'hsl(0 0% 98%)',
  card: 'hsl(0 0% 100%)',
  input: 'hsl(0 0% 95%)',
  
  // Text
  textPrimary: 'hsl(222.2 84% 4.9%)',
  textSecondary: 'hsl(215.4 16.3% 46.9%)',
  textMuted: 'hsl(215.4 16.3% 56.9%)',
  textInverse: 'hsl(210 40% 98%)',
  
  // Border
  border: 'hsl(214.3 31.8% 91.4%)',
  borderLight: 'hsl(214.3 31.8% 95%)',
  
  // Primary
  primary: 'hsl(222.2 47.4% 11.2%)',
  primaryForeground: 'hsl(210 40% 98%)',
  primaryHover: 'hsl(222.2 47.4% 16.2%)',
  
  // Success
  success: 'hsl(142.1 76.2% 36.3%)',
  successForeground: 'hsl(355.7 100% 97.3%)',
  successBg: 'hsl(142.1 76.2% 96.3%)',
  
  // Warning
  warning: 'hsl(32.6 94.6% 43.7%)',
  warningForeground: 'hsl(48.3 96% 89.8%)',
  warningBg: 'hsl(32.6 94.6% 96.7%)',
  
  // Error
  error: 'hsl(0 84.2% 60.2%)',
  errorForeground: 'hsl(210 40% 98%)',
  errorBg: 'hsl(0 84.2% 97.2%)',
  
  // Neutral
  muted: 'hsl(210 40% 96%)',
  mutedForeground: 'hsl(215.4 16.3% 46.9%)',
  
  // Shadows
  shadow: 'hsl(0 0% 0% / 0.05)',
  shadowHover: 'hsl(0 0% 0% / 0.1)',
};

export const darkTheme: ThemeColors = {
  // Background
  background: 'hsl(222.2 84% 4.9%)',
  surface: 'hsl(222.2 47.4% 11.2%)',
  card: 'hsl(222.2 47.4% 11.2%)',
  input: 'hsl(222.2 47.4% 16.2%)',
  
  // Text
  textPrimary: 'hsl(210 40% 98%)',
  textSecondary: 'hsl(215.3 19.3% 65.1%)',
  textMuted: 'hsl(215.3 19.3% 55.1%)',
  textInverse: 'hsl(222.2 84% 4.9%)',
  
  // Border
  border: 'hsl(217.2 32.6% 17.5%)',
  borderLight: 'hsl(217.2 32.6% 22.5%)',
  
  // Primary
  primary: 'hsl(210 40% 98%)',
  primaryForeground: 'hsl(222.2 47.4% 11.2%)',
  primaryHover: 'hsl(210 40% 93%)',
  
  // Success
  success: 'hsl(142.1 70.6% 45.3%)',
  successForeground: 'hsl(144.9 80.4% 10%)',
  successBg: 'hsl(142.1 70.6% 15.3%)',
  
  // Warning
  warning: 'hsl(32.6 94.6% 63.7%)',
  warningForeground: 'hsl(48.3 96% 10%)',
  warningBg: 'hsl(32.6 94.6% 16.7%)',
  
  // Error
  error: 'hsl(0 62.8% 70.2%)',
  errorForeground: 'hsl(210 40% 98%)',
  errorBg: 'hsl(0 62.8% 20.2%)',
  
  // Neutral
  muted: 'hsl(217.2 32.6% 17.5%)',
  mutedForeground: 'hsl(215.3 19.3% 65.1%)',
  
  // Shadows
  shadow: 'hsl(0 0% 0% / 0.3)',
  shadowHover: 'hsl(0 0% 0% / 0.5)',
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

export const defaultTheme: Theme = 'light';
