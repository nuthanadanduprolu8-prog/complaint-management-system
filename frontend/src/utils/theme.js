import { createTheme } from '@mui/material/styles';

// Shared design tokens that don't change between light/dark
const baseTypography = {
  fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  h4: { fontWeight: 700 },
  h5: { fontWeight: 700 },
  h6: { fontWeight: 600 },
  button: { textTransform: 'none', fontWeight: 600 },
};

const lightPalette = {
  mode: 'light',
  primary: { main: '#1e3a5f', light: '#2f5680', dark: '#12253c', contrastText: '#ffffff' },
  secondary: { main: '#e07a2c', contrastText: '#ffffff' },
  success: { main: '#2e7d32' },
  warning: { main: '#ed6c02' },
  error: { main: '#c62828' },
  background: { default: '#f4f6f9', paper: '#ffffff' },
  text: { primary: '#1c2733', secondary: '#5f6b7a' },
};

const darkPalette = {
  mode: 'dark',
  primary: { main: '#5b8ec9', light: '#84aad9', dark: '#3a6699', contrastText: '#0b1420' },
  secondary: { main: '#f0965a', contrastText: '#0b1420' },
  success: { main: '#4caf50' },
  warning: { main: '#ffa726' },
  error: { main: '#ef5350' },
  background: { default: '#0f1720', paper: '#161f2b' },
  text: { primary: '#e7ecf2', secondary: '#9aa7b5' },
};

// Factory so the theme can be rebuilt whenever the user toggles light/dark
export const buildTheme = (mode = 'light') =>
  createTheme({
    palette: mode === 'dark' ? darkPalette : lightPalette,
    typography: baseTypography,
    shape: { borderRadius: 10 },
    components: {
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiButton: { styleOverrides: { root: { borderRadius: 8, paddingTop: 8, paddingBottom: 8 } } },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            boxShadow:
              theme.palette.mode === 'dark'
                ? '0 2px 14px rgba(0,0,0,0.4)'
                : '0 2px 12px rgba(30, 58, 95, 0.08)',
            border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(30, 58, 95, 0.06)'}`,
          }),
        },
      },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    },
  });

// Backward-compatible default export (light theme) for any code that
// hasn't been migrated to ThemeModeContext yet.
export default buildTheme('light');
