import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import theme from './theme';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InitColorSchemeScript attribute='[data-theme="%s"]' />
    <ThemeProvider theme={theme} defaultMode="system">
      <CssBaseline enableColorScheme />
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
