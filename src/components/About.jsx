import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useI18n } from '../i18n/LanguageContext';
import { Eyebrow, Marked, PixelCluster } from './Decorations';
import PORTRAIT from '../img/Professional Office Portrait with Notebook.jpeg';

export default function About() {
  const { t } = useI18n();
  const facts = t('about.facts');

  return (
    <Box component="section" id="sobre-mi" sx={{ bgcolor: 'background.alt', py: { xs: 10, md: 14 }, position: 'relative' }}>
      <Container>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' }, alignItems: 'center' }}>
          <Box sx={{ position: 'relative' }}>
            <Box
              component="img"
              src={PORTRAIT}
              alt={t('about.photoAlt')}
              loading="lazy"
              sx={{
                display: 'block',
                width: '100%',
                height: { xs: 420, md: 560 },
                objectFit: 'cover',
                objectPosition: 'center 20%',
                borderRadius: { xs: '32px', md: '48px 48px 200px 48px' },
                bgcolor: 'background.paper',
              }}
            />
            <PixelCluster
              pattern="c"
              size={12}
              color="primary.main"
              sx={{ position: 'absolute', top: -18, left: 40, display: { xs: 'none', sm: 'grid' } }}
            />
          </Box>

          <Box>
            <Eyebrow>{t('about.eyebrow')}</Eyebrow>
            <Typography variant="h2" sx={{ mb: 3 }}>
              {t('about.title')}
            </Typography>
            <Typography sx={{ fontSize: { xs: '1.1rem', md: '1.2rem' }, fontWeight: 500, maxWidth: 600, mb: 2.5 }}>
              <Marked>{t('about.bio')}</Marked>
            </Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 600, mb: 5 }}>{t('about.description')}</Typography>

            <Box component="dl" sx={{ m: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
              {facts.map((fact) => (
                <Box key={fact.label} sx={{ p: 3, borderRadius: '24px', border: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
                  <Typography component="dt" variant="overline" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.6, mb: 1 }}>
                    {fact.label}
                  </Typography>
                  <Typography component="dd" sx={{ m: 0, fontWeight: 600 }}>
                    <Marked>{fact.value}</Marked>
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 6, md: 10 }, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {[
            { title: t('about.missionTitle'), text: t('about.mission'), dark: true },
            { title: t('about.visionTitle'), text: t('about.vision') },
          ].map((card) => (
            <Box
              key={card.title}
              sx={{
                p: { xs: 3.5, md: 5 },
                borderRadius: '32px',
                border: 1,
                borderColor: card.dark ? 'primary.main' : 'divider',
                bgcolor: card.dark ? 'primary.main' : 'background.paper',
                color: card.dark ? 'primary.contrastText' : 'text.primary',
              }}
            >
              <Typography variant="h3" component="h3" sx={{ mb: 2 }}>
                {card.title}
              </Typography>
              <Typography sx={{ opacity: card.dark ? 0.9 : 1, color: card.dark ? 'inherit' : 'text.secondary' }}>
                {card.text}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: { xs: 5, md: 6 } }}>
          <Typography variant="overline" component="h3" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
            {t('about.valuesTitle')}
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
            {t('about.values').map((value) => (
              <Box
                component="li"
                key={value}
                sx={{
                  px: 2.25,
                  py: 1,
                  borderRadius: 999,
                  border: 1,
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                }}
              >
                {value}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
