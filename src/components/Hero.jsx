import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import VerifiedOutlined from '@mui/icons-material/VerifiedOutlined';
import { useI18n } from '../i18n/LanguageContext';
import { CONTACT } from '../i18n/translations';
import { Eyebrow, PixelCluster } from './Decorations';
import HERO_IMG from '../img/Bronze Justice Beneath Blended Flags.png';

export default function Hero() {
  const { t } = useI18n();

  return (
    <Box component="section" id="inicio" sx={{ position: 'relative', pt: { xs: 6, md: 10 }, pb: { xs: 8, md: 12 }, overflow: 'hidden' }}>
      <PixelCluster pattern="b" size={12} sx={{ position: 'absolute', top: 24, right: { xs: 16, md: 40 }, opacity: 0.9 }} />

      <Container>
        <Eyebrow>{t('hero.eyebrow')}</Eyebrow>
        <Typography variant="h1" sx={{ maxWidth: '15ch', textWrap: 'balance' }}>
          {t('hero.title')}
        </Typography>

        <Box
          sx={{
            mt: { xs: 5, md: 8 },
            display: 'grid',
            gap: { xs: 5, md: 6 },
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            alignItems: 'end',
          }}
        >
          <Stack spacing={3.5}>
            <Stack spacing={1.5}>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 480 }}>
                {t('hero.subtitle')}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
              <Box
                sx={{
                  flexShrink: 0,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <PlaceOutlined fontSize="small" />
              </Box>
              <Typography sx={{ fontWeight: 600, pt: 1, lineHeight: 1.4 }}>{t('hero.location')}</Typography>
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
              <Button href="#servicios" variant="contained" color="primary" size="large" endIcon={<ArrowOutwardRounded />}>
                {t('hero.cta')}
              </Button>
              <Button
                href={CONTACT.phoneHref}
                variant="outlined"
                color="inherit"
                size="large"
                sx={{ borderColor: 'divider' }}
              >
                {CONTACT.phoneLabel}
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
            <Box
              component="img"
              src={HERO_IMG}
              alt={t('hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: { xs: 300, sm: 400, md: 480 },
                objectFit: 'cover',
                objectPosition: 'right center',
                borderRadius: { xs: '32px', md: '200px 48px 48px 48px' },
                bgcolor: 'background.alt',
              }}
            />
            <Stack
              direction="row"
              spacing={1}
              sx={{
                position: 'absolute',
                left: { xs: 16, md: 24 },
                bottom: { xs: 16, md: 24 },
                right: 16,
                width: 'fit-content',
                alignItems: 'center',
                px: 2,
                py: 1.25,
                borderRadius: 999,
                bgcolor: 'background.default',
                color: 'text.primary',
                fontSize: '0.85rem',
                fontWeight: 600,
                boxShadow: '0 10px 30px rgba(0,0,0,.12)',
              }}
            >
              <VerifiedOutlined fontSize="small" sx={{ color: 'primary.main', '[data-theme="dark"] &': { color: 'text.primary' } }} />
              <span>{t('hero.badge')}</span>
            </Stack>
            <PixelCluster
              pattern="a"
              size={16}
              sx={{ position: 'absolute', top: -24, right: -8, display: { xs: 'none', sm: 'grid' } }}
            />
            <PixelCluster
              pattern="c"
              size={12}
              color="primary.main"
              sx={{ position: 'absolute', bottom: -18, right: 48, display: { xs: 'none', sm: 'grid' } }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
