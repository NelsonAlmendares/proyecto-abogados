import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import { useI18n } from '../i18n/LanguageContext';
import { Eyebrow } from './Decorations';
import AreaTabs from './AreaTabs';

export default function Services({ onSelect }) {
  const { t } = useI18n();
  const items = t('services.items');
  const areas = t('services.areas');
  const [area, setArea] = useState(areas[0].id);
  // Keep the global index: the appointment form identifies services by it.
  const visible = items.map((item, index) => ({ ...item, index })).filter((item) => item.area === area);

  return (
    <Box component="section" id="servicios" sx={{ py: { xs: 10, md: 14 } }}>
      <Container>
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 3, md: 8 },
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            alignItems: 'end',
            mb: { xs: 6, md: 8 },
          }}
        >
          <div>
            <Eyebrow>{t('services.eyebrow')}</Eyebrow>
            <Typography variant="h2">{t('services.title')}</Typography>
          </div>
          <Typography sx={{ color: 'text.secondary', maxWidth: 440 }}>{t('services.intro')}</Typography>
        </Box>

        <AreaTabs
          areas={areas}
          value={area}
          onChange={setArea}
          idPrefix="servicios"
          label={t('services.title')}
          sx={{ mb: { xs: 4, md: 5 } }}
        />

        <Box
          component="ul"
          id="servicios-panel"
          role="tabpanel"
          aria-labelledby={`servicios-tab-${area}`}
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          }}
        >
          {visible.map((item, i) => (
            <Box component="li" key={item.title}>
              {/* Whole card links to the appointment form with this service preselected. */}
              <Box
                component="a"
                href="#cita"
                onClick={() => onSelect?.(String(item.index))}
                sx={{
                  height: '100%',
                  minHeight: { xs: 120, md: 168 },
                  p: { xs: 3, md: 3.5 },
                  borderRadius: '28px',
                  border: 1,
                  borderColor: 'divider',
                  bgcolor: i % 2 ? 'background.alt' : 'background.paper',
                  color: 'text.primary',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  transition: 'background-color .3s ease, color .3s ease, border-color .3s ease',
                  '& .desc': { color: 'text.secondary', transition: 'color .3s ease' },
                  '& .arrow': { transition: 'transform .3s ease, opacity .3s ease', opacity: 0.35 },
                  '&:hover, &:focus-visible': {
                    bgcolor: 'primary.main',
                    borderColor: 'primary.main',
                    color: 'primary.contrastText',
                    '& .desc': { color: 'inherit' },
                    '& .arrow': { opacity: 1, transform: 'translate(3px, -3px)' },
                  },
                }}
              >
                <Typography component="span" sx={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.6 }}>
                  {String(i + 1).padStart(2, '0')}
                </Typography>
                <Typography variant="h3" component="h3" sx={{ hyphens: 'auto' }}>
                  {item.title}
                </Typography>
                <Typography className="desc" variant="body2" sx={{ flex: 1 }}>
                  {item.desc}
                </Typography>
                <Box
                  component="span"
                  sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontWeight: 600, fontSize: '0.95rem' }}
                >
                  {t('services.cta')}
                  <ArrowOutwardRounded className="arrow" fontSize="small" />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
