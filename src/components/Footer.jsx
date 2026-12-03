import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useI18n } from '../i18n/LanguageContext';
import { CONTACT } from '../i18n/translations';
import { NAV } from './Header';
import { Marked, PixelCluster } from './Decorations';

const muted = '#9A9A9A';

function ColTitle({ children }) {
  return (
    <Typography variant="overline" component="h2" sx={{ color: '#F5F5F5', display: 'block', mb: 2 }}>
      {children}
    </Typography>
  );
}

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ bgcolor: 'background.footer', color: muted, pt: { xs: 8, md: 12 }, pb: 4 }}>
      <Container>
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 6, md: 8 },
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '5fr 4fr 3fr' },
          }}
        >
          <Box sx={{ gridColumn: { sm: '1 / -1', md: 'auto' } }}>
            <Typography sx={{ color: '#F5F5F5', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em', mb: 2 }}>
              {t('brand')}
            </Typography>
            <Typography variant="body2" sx={{ maxWidth: 380 }}>
              {t('footer.tagline')}
            </Typography>
            <PixelCluster pattern="a" size={10} color="#F5F5F5" sx={{ mt: 4 }} />
          </Box>

          <Box component="address" sx={{ fontStyle: 'normal' }}>
            <ColTitle>{t('footer.contact')}</ColTitle>
            <Stack spacing={1.5} sx={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              <Link href={CONTACT.phoneHref} underline="hover" sx={{ color: 'inherit' }}>
                {CONTACT.phoneLabel}
              </Link>
              <Link href={`mailto:${CONTACT.email}`} underline="hover" sx={{ color: 'inherit', overflowWrap: 'anywhere' }}>
                {CONTACT.email}
              </Link>
              <span>{CONTACT.address}</span>
            </Stack>
          </Box>

          <Box component="nav">
            <ColTitle>{t('footer.links')}</ColTitle>
            <Stack spacing={1.25}>
              {NAV.map((item) => (
                <Link key={item.id} href={`#${item.id}`} underline="hover" sx={{ color: 'inherit', fontSize: '0.95rem' }}>
                  {t(item.key)}
                </Link>
              ))}
            </Stack>
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 8, md: 10 }, maxWidth: 820, fontSize: '0.85rem', lineHeight: 1.6 }}>
          <ColTitle>{t('footer.disclaimerTitle')}</ColTitle>
          <p style={{ margin: 0 }}>
            <Marked>{t('footer.disclaimer')}</Marked>
          </p>
        </Box>

        <Box
          sx={{
            mt: { xs: 5, md: 6 },
            pt: 3,
            borderTop: '1px solid rgba(255,255,255,.12)',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            justifyContent: 'space-between',
            alignItems: { sm: 'center' },
            fontSize: '0.85rem',
          }}
        >
          <span>
            © {year} {t('brand')}. {t('footer.rights')}
          </span>
        </Box>
      </Container>
    </Box>
  );
}
