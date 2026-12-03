import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { useI18n } from '../i18n/LanguageContext';
import { CONTACT } from '../i18n/translations';

// WhatsApp brand green so the button is instantly recognizable.
const WHATSAPP_GREEN = '#25D366';

/** Floating WhatsApp shortcut, visible on every screen size. */
export default function WhatsAppButton() {
  const { t } = useI18n();
  return (
    <Tooltip title={t('whatsapp')} placement="left">
      <Fab
        component="a"
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp')}
        sx={{
          position: 'fixed',
          right: { xs: 16, md: 28 },
          bottom: { xs: 16, md: 28 },
          zIndex: 1050,
          width: 60,
          height: 60,
          bgcolor: WHATSAPP_GREEN,
          color: '#FFFFFF',
          boxShadow: '0 10px 30px rgba(0,0,0,.18)',
          '&:hover': { bgcolor: '#1EBE5A' },
        }}
      >
        <WhatsApp sx={{ fontSize: 32 }} />
      </Fab>
    </Tooltip>
  );
}
