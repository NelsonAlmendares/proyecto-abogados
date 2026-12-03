import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import { useI18n } from '../i18n/LanguageContext';
import { Eyebrow, Marked } from './Decorations';

const EMPTY = { name: '', contact: '', message: '' };

/**
 * Simple appointment request form. `service` holds the index of the chosen
 * service (as a string) or 'other', so it survives language switches.
 */
export default function AppointmentForm({ service, onServiceChange }) {
  const { t } = useI18n();
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));
  const missing = (key) => touched && !values[key].trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!values.name.trim() || !values.contact.trim() || !values.message.trim()) return;

    const payload = { ...values, service: service === 'other' ? t('form.other') : t('services.items')[service]?.title ?? '' };
    // TODO: connect the form here — send `payload` to the chosen backend
    // (e.g. a serverless function, Formspree or an email API). Nothing is
    // sent anywhere yet; we only show the confirmation message.
    void payload;

    setSent(true);
    setValues(EMPTY);
    setTouched(false);
    onServiceChange('');
  };

  return (
    <Box
      id="cita"
      sx={{
        mt: { xs: 8, md: 10 },
        p: { xs: 3, sm: 5, md: 6 },
        borderRadius: { xs: '32px', md: '48px' },
        bgcolor: 'background.alt',
        border: 1,
        borderColor: 'divider',
        display: 'grid',
        gap: { xs: 4, md: 8 },
        gridTemplateColumns: { xs: '1fr', md: '4fr 8fr' },
      }}
    >
      <div>
        <Eyebrow>{t('form.eyebrow')}</Eyebrow>
        <Typography variant="h2" sx={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)', textWrap: 'balance' }}>
          {t('form.title')}
        </Typography>
      </div>

      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          '& .MuiOutlinedInput-root': { bgcolor: 'background.paper', borderRadius: '16px' },
        }}
      >
        <TextField
          label={t('form.name')}
          name="name"
          autoComplete="name"
          required
          value={values.name}
          onChange={set('name')}
          error={missing('name')}
          helperText={missing('name') ? t('form.required') : ' '}
        />
        <TextField
          label={t('form.contact')}
          name="contact"
          autoComplete="email"
          required
          value={values.contact}
          onChange={set('contact')}
          error={missing('contact')}
          helperText={missing('contact') ? t('form.required') : ' '}
        />
        <TextField
          select
          label={t('form.service')}
          name="service"
          value={service}
          onChange={(e) => onServiceChange(e.target.value)}
          helperText=" "
          sx={{ gridColumn: '1 / -1' }}
        >
          {t('services.items').map((item, i) => (
            <MenuItem key={item.title} value={String(i)}>
              {item.title}
            </MenuItem>
          ))}
          <MenuItem value="other">{t('form.other')}</MenuItem>
        </TextField>
        <TextField
          label={t('form.message')}
          name="message"
          required
          multiline
          minRows={4}
          value={values.message}
          onChange={set('message')}
          error={missing('message')}
          helperText={missing('message') ? t('form.required') : ' '}
          sx={{ gridColumn: '1 / -1' }}
        />
        <Box sx={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
          <Button type="submit" variant="contained" endIcon={<ArrowOutwardRounded />}>
            {t('form.submit')}
          </Button>
          {sent && (
            <Alert severity="success" onClose={() => setSent(false)} sx={{ borderRadius: '16px' }}>
              <Marked>{t('form.success')}</Marked>
            </Alert>
          )}
        </Box>
      </Box>
    </Box>
  );
}
