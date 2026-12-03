import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useI18n } from '../i18n/LanguageContext';
import { serif } from '../theme';
import { PastelCircles, PixelCluster } from './Decorations';

export default function Quote() {
  const { t } = useI18n();

  return (
    <Box component="section" sx={{ bgcolor: 'background.alt', py: { xs: 10, md: 16 }, position: 'relative', overflow: 'hidden' }}>
      <PixelCluster pattern="a" size={14} sx={{ position: 'absolute', right: { xs: 16, md: 48 }, bottom: 32 }} />
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <PastelCircles size={52} sx={{ justifyContent: 'center', mb: 5 }} />
        <Box component="figure" sx={{ m: 0 }}>
          <Typography
            component="blockquote"
            sx={{
              m: 0,
              fontFamily: serif,
              fontWeight: 500,
              fontSize: 'clamp(1.9rem, 4.4vw, 3.4rem)',
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              textWrap: 'balance',
            }}
          >
            “{t('quote.text')}”
          </Typography>
          <Box
            component="figcaption"
            sx={{ mt: 5, display: 'inline-flex', alignItems: 'center', gap: 1.5, color: 'text.secondary', fontWeight: 500 }}
          >
            <Box component="span" sx={{ width: 32, height: '1px', bgcolor: 'currentColor' }} />
            {t('quote.author')}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
