import { createTheme } from '@mui/material/styles';

// Design tokens. Navy blue and images stay identical in both schemes;
// everything else is a token swap emitted as CSS variables under
// :root (light) and [data-theme="dark"] (dark).
export const NAVY = '#011B51';
export const NAVY_LIGHT = '#0A2A6B';
export const PASTELS = {
  mint: '#CDEBDD',
  lavender: '#DCD6F7',
  peach: '#FAD9C8',
  yellow: '#F7EDB8',
};

const sans = '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif';
export const serif = '"Playfair Display", Georgia, "Times New Roman", serif';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: '[data-theme="%s"]',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: NAVY, light: NAVY_LIGHT, contrastText: '#FFFFFF' },
        background: { default: '#FFFFFF', paper: '#FFFFFF', alt: '#F9F8F6', footer: '#0A0A0A' },
        text: { primary: '#111111', secondary: '#55534E' },
        divider: 'rgba(17, 17, 17, 0.12)',
        ink: { main: '#111111', contrastText: '#FFFFFF' },
      },
    },
    dark: {
      palette: {
        primary: { main: NAVY, light: NAVY_LIGHT, contrastText: '#FFFFFF' },
        background: { default: '#0A0A0A', paper: '#1E1E1E', alt: '#121212', footer: '#050505' },
        text: { primary: '#F5F5F5', secondary: '#A8A6A1' },
        divider: 'rgba(245, 245, 245, 0.12)',
        ink: { main: '#F5F5F5', contrastText: '#0A0A0A' },
      },
    },
  },
  typography: {
    fontFamily: sans,
    fontSize: 16,
    h1: {
      fontWeight: 700,
      fontSize: 'clamp(2.6rem, 7vw, 5.6rem)',
      lineHeight: 1.02,
      letterSpacing: '-0.035em',
    },
    h2: {
      fontWeight: 700,
      fontSize: 'clamp(2rem, 4.6vw, 3.6rem)',
      lineHeight: 1.08,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontWeight: 600,
      fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)',
      lineHeight: 1.25,
      letterSpacing: '-0.015em',
    },
    body1: { fontSize: '1.0625rem', lineHeight: 1.6 },
    body2: { fontSize: '1rem', lineHeight: 1.6 },
    overline: { fontWeight: 600, letterSpacing: '0.16em', fontSize: '0.75rem' },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth', scrollPaddingTop: 88 },
        'body, header, section, footer, .MuiPaper-root': {
          transition: 'background-color .4s ease, color .4s ease, border-color .4s ease',
        },
        '::selection': { background: NAVY, color: '#FFFFFF' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 24,
          paddingBlock: 12,
          fontSize: '1rem',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          '& .MuiButton-endIcon': { transition: 'transform .25s ease' },
          '&:hover .MuiButton-endIcon': { transform: 'translate(2px, -2px)' },
        },
        sizeSmall: { paddingInline: 18, paddingBlock: 8, fontSize: '0.9rem' },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
      styleOverrides: {
        root: ({ theme }) => ({
          paddingInline: 20,
          [theme.breakpoints.up('sm')]: { paddingInline: 32 },
        }),
      },
    },
  },
});

export default theme;
