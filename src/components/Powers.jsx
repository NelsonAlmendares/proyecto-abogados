import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { useI18n } from '../i18n/LanguageContext';
import { CONTACT } from '../i18n/translations';
import { Eyebrow, PixelCluster } from './Decorations';
// "Monumento al Salvador del Mundo" by Frankjh, CC BY-SA 3.0, via Wikimedia Commons.
import POWERS_IMG from '../img/Monumento al Salvador del Mundo.jpg';

export default function Powers() {
  const { t } = useI18n();
  const items = t('powers.items');

  return (
    <Box component="section" id="poderes" sx={{ bgcolor: 'background.alt', py: { xs: 10, md: 14 }, position: 'relative' }}>
      <PixelCluster pattern="c" size={12} sx={{ position: 'absolute', left: { xs: 16, md: 32 }, top: 32 }} />
      <Container>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Stack spacing={4}>
            <div>
              <Eyebrow>{t('powers.eyebrow')}</Eyebrow>
              <Typography variant="h2" sx={{ textWrap: 'balance' }}>
                {t('powers.title')}
              </Typography>
            </div>
            <Box
              component="img"
              src={POWERS_IMG}
              alt={t('powers.imageAlt')}
              loading="lazy"
              sx={{
                width: '100%',
                height: { xs: 220, md: 280 },
                objectFit: 'cover',
                borderRadius: { xs: '40px', md: 999 },
                bgcolor: 'background.paper',
              }}
            />
          </Stack>

          <Stack spacing={2} sx={{ justifyContent: 'center' }}>
            {items.map((item, i) => {
              const green = i === 1;
              return (
                <Box
                  key={item}
                  sx={{
                    p: { xs: 3, md: 4 },
                    borderRadius: '28px',
                    display: 'flex',
                    gap: 3,
                    alignItems: 'flex-start',
                    bgcolor: green ? 'primary.main' : 'background.paper',
                    color: green ? 'primary.contrastText' : 'text.primary',
                    border: 1,
                    borderColor: green ? 'primary.main' : 'divider',
                    ml: { md: i === 1 ? 0 : 5 },
                    mr: { md: i === 1 ? 5 : 0 },
                    transition: 'transform .3s ease',
                    '&:hover': { transform: 'translateY(-4px)' },
                  }}
                >
                  <Typography sx={{ fontWeight: 600, fontSize: '0.85rem', opacity: 0.7, pt: 0.5 }}>0{i + 1}</Typography>
                  <Typography variant="h3" sx={{ flex: 1 }}>
                    {item}
                  </Typography>
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: green ? 'rgba(255,255,255,.14)' : 'background.alt',
                    }}
                  >
                    <CheckRounded fontSize="small" />
                  </Box>
                </Box>
              );
            })}

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{ pt: 2, alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
            >
              <Typography sx={{ fontWeight: 600, maxWidth: 320 }}>{t('powers.note')}</Typography>
              <Button href={CONTACT.phoneHref} variant="contained" endIcon={<ArrowOutwardRounded />}>
                {t('call')}
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
