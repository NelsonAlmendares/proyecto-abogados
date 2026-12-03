import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import DrawOutlined from '@mui/icons-material/DrawOutlined';
import ForumOutlined from '@mui/icons-material/ForumOutlined';
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';
import UploadFileOutlined from '@mui/icons-material/UploadFileOutlined';
import { useI18n } from '../i18n/LanguageContext';
import { Eyebrow, PixelCluster } from './Decorations';

const ICONS = [ForumOutlined, UploadFileOutlined, DrawOutlined, LocalShippingOutlined];

export default function HowItWorks() {
  const { t } = useI18n();
  const steps = t('steps.items');

  return (
    <Box component="section" id="como-funciona" sx={{ bgcolor: 'background.alt', py: { xs: 10, md: 14 }, position: 'relative' }}>
      <PixelCluster pattern="a" size={12} sx={{ position: 'absolute', right: { xs: 16, md: 40 }, top: 32 }} />
      <Container>
        <Eyebrow>{t('steps.eyebrow')}</Eyebrow>
        <Typography variant="h2" sx={{ mb: { xs: 6, md: 8 }, maxWidth: '18ch', textWrap: 'balance' }}>
          {t('steps.title')}
        </Typography>

        <Box
          component="ol"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          }}
        >
          {steps.map((step, i) => {
            const Icon = ICONS[i];
            const green = i === 2;
            return (
              <Box
                component="li"
                key={step.title}
                sx={{
                  p: { xs: 3, md: 3.5 },
                  borderRadius: '28px',
                  border: 1,
                  borderColor: green ? 'primary.main' : 'divider',
                  bgcolor: green ? 'primary.main' : 'background.paper',
                  color: green ? 'primary.contrastText' : 'text.primary',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: green ? 'rgba(255,255,255,.14)' : 'background.alt',
                    }}
                  >
                    <Icon fontSize="small" />
                  </Box>
                  <Typography component="span" sx={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.6 }}>
                    0{i + 1}
                  </Typography>
                </Box>
                <Typography variant="h3">{step.title}</Typography>
                <Typography variant="body2" sx={{ color: green ? 'inherit' : 'text.secondary', opacity: green ? 0.85 : 1 }}>
                  {step.desc}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
