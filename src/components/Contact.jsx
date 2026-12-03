import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded';
import MapOutlined from '@mui/icons-material/MapOutlined';
import NavigationOutlined from '@mui/icons-material/NavigationOutlined';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import ScheduleOutlined from '@mui/icons-material/ScheduleOutlined';
import { useI18n } from '../i18n/LanguageContext';
import { CONTACT } from '../i18n/translations';
import AppointmentForm from './AppointmentForm';
import { Eyebrow, Marked, PixelCluster } from './Decorations';
import LeafletMap from './LeafletMap';

function InfoRow({ icon, label, children }) {
  return (
    <Stack direction="row" spacing={2.5} sx={{ py: 3, borderTop: 1, borderColor: 'divider' }}>
      <Box
        sx={{
          flexShrink: 0,
          width: 44,
          height: 44,
          borderRadius: '50%',
          bgcolor: 'background.alt',
          border: 1,
          borderColor: 'divider',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.8 }}>
          {label}
        </Typography>
        <Box sx={{ fontWeight: 600, fontSize: '1.0625rem', lineHeight: 1.5, overflowWrap: 'anywhere' }}>{children}</Box>
      </Box>
    </Stack>
  );
}

export default function Contact({ service, onServiceChange }) {
  const { t } = useI18n();

  return (
    <Box component="section" id="contacto" sx={{ py: { xs: 10, md: 14 }, position: 'relative' }}>
      <Container>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' } }}>
          <Box>
            <Eyebrow>{t('contact.eyebrow')}</Eyebrow>
            <Typography variant="h2" sx={{ mb: 5 }}>
              {t('contact.title')}
            </Typography>

            <Box component="address" sx={{ fontStyle: 'normal' }}>
              <InfoRow icon={<PhoneOutlined fontSize="small" />} label={t('contact.phone')}>
                <Link href={CONTACT.phoneHref} color="inherit" underline="hover">
                  {CONTACT.phoneLabel}
                </Link>
              </InfoRow>
              <InfoRow icon={<MailOutlineRounded fontSize="small" />} label={t('contact.email')}>
                <Link href={`mailto:${CONTACT.email}`} color="inherit" underline="hover">
                  {CONTACT.email}
                </Link>
              </InfoRow>
              <InfoRow icon={<PlaceOutlined fontSize="small" />} label={t('contact.address')}>
                {CONTACT.address}
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 400, mt: 1.5, mb: 1 }}>
                  {t('contact.directions')}
                </Typography>
                <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
                  {[
                    { href: CONTACT.googleMapsHref, label: t('contact.googleMaps'), icon: <MapOutlined /> },
                    { href: CONTACT.wazeHref, label: t('contact.waze'), icon: <NavigationOutlined /> },
                  ].map((link) => (
                    <Button
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      color="inherit"
                      size="small"
                      startIcon={link.icon}
                      sx={{ borderColor: 'divider', px: 2, '&:hover': { borderColor: 'primary.main' } }}
                    >
                      {link.label}
                    </Button>
                  ))}
                </Stack>
              </InfoRow>
              <InfoRow icon={<ScheduleOutlined fontSize="small" />} label={t('hours.title')}>
                <Marked>{t('hours.value')}</Marked>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 400, mt: 0.5 }}>
                  {t('hours.note')}
                </Typography>
                <Box
                  sx={{
                    mt: 1.5,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 1.75,
                    py: 0.75,
                    borderRadius: 999,
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  <HomeOutlined sx={{ fontSize: 18 }} />
                  {t('hours.homeService')}
                </Box>
              </InfoRow>
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2 }}>
              <Button href={CONTACT.phoneHref} variant="contained" endIcon={<ArrowOutwardRounded />}>
                {t('call')}
              </Button>
            </Stack>
          </Box>

          <Box sx={{ position: 'relative' }}>
            <LeafletMap
              center={CONTACT.coords}
              label={t('contact.mapLabel')}
              popup={`<strong>${t('brand')}</strong><br/>${CONTACT.address}`}
            />
            <PixelCluster
              pattern="b"
              size={14}
              sx={{ position: 'absolute', top: -20, right: -20, zIndex: 1, display: { xs: 'none', md: 'grid' } }}
            />
          </Box>
        </Box>

        <AppointmentForm service={service} onServiceChange={onServiceChange} />
      </Container>
    </Box>
  );
}
