import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { useI18n } from '../i18n/LanguageContext';
import { Eyebrow, Marked } from './Decorations';
import AreaTabs from './AreaTabs';

function CheckList({ items, dense }) {
  return (
    <Stack component="ul" spacing={dense ? 1 : 1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {items.map((item) => (
        <Box component="li" key={item} sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
          <CheckRounded sx={{ fontSize: 18, mt: '3px', flexShrink: 0, opacity: 0.8 }} />
          <Typography variant="body2" component="span" sx={{ fontSize: dense ? '0.95rem' : undefined }}>
            <Marked>{item}</Marked>
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}

export default function Documents() {
  const { t } = useI18n();
  const groups = t('documents.groups');
  const areas = t('services.areas');
  const [area, setArea] = useState(areas[0].id);
  const visible = groups.filter((group) => group.area === area);

  return (
    <Box component="section" id="documentos" sx={{ py: { xs: 10, md: 14 } }}>
      <Container>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' } }}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: 112 }, alignSelf: 'start' }}>
            <Eyebrow>{t('documents.eyebrow')}</Eyebrow>
            <Typography variant="h2" sx={{ mb: 5, textWrap: 'balance' }}>
              {t('documents.title')}
            </Typography>
            <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: '28px', bgcolor: 'primary.main', color: 'primary.contrastText' }}>
              <Typography variant="h3" sx={{ mb: 2.5 }}>
                {t('documents.generalTitle')}
              </Typography>
              <CheckList items={t('documents.general')} />
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 3 }}>
              {t('documents.note')}
            </Typography>
          </Box>

          <Box sx={{ minWidth: 0 }}>
          <AreaTabs
            areas={areas}
            value={area}
            onChange={setArea}
            idPrefix="documentos"
            label={t('documents.title')}
            sx={{ mb: 3 }}
          />
          <Box
            id="documentos-panel"
            role="tabpanel"
            aria-labelledby={`documentos-tab-${area}`}
            sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, alignContent: 'start' }}
          >
            {visible.map((group, i) => (
              <Box
                key={group.title}
                sx={{
                  // A lone last card fills the row instead of leaving a gap.
                  gridColumn: { sm: i === visible.length - 1 && i % 2 === 0 ? '1 / -1' : 'auto' },
                  p: 3,
                  borderRadius: '24px',
                  border: 1,
                  borderColor: 'divider',
                  bgcolor: i % 2 ? 'background.alt' : 'background.paper',
                }}
              >
                <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.125rem', letterSpacing: '-0.01em', mb: 2 }}>
                  {group.title}
                </Typography>
                <CheckList items={group.items} dense />
              </Box>
            ))}
          </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
