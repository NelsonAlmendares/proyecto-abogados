import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AddRounded from '@mui/icons-material/AddRounded';
import { useI18n } from '../i18n/LanguageContext';
import { Eyebrow, Marked } from './Decorations';

export default function Faq() {
  const { t } = useI18n();
  const items = t('faq.items');

  return (
    <Box component="section" id="preguntas" sx={{ py: { xs: 10, md: 14 } }}>
      <Container>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' } }}>
          <div>
            <Eyebrow>{t('faq.eyebrow')}</Eyebrow>
            <Typography variant="h2" sx={{ textWrap: 'balance' }}>
              {t('faq.title')}
            </Typography>
          </div>

          <Box>
            {items.map((item, i) => (
              <Accordion
                key={item.q}
                disableGutters
                elevation={0}
                square
                sx={{
                  bgcolor: 'transparent',
                  // Accordion ships a fixed light-mode text color; use the theme token so it flips in dark mode.
                  color: 'text.primary',
                  borderTop: 1,
                  borderColor: 'divider',
                  '&:last-of-type': { borderBottom: 1, borderColor: 'divider' },
                  '&::before': { display: 'none' },
                }}
              >
                <AccordionSummary
                  expandIcon={<AddRounded />}
                  aria-controls={`faq-${i}-content`}
                  id={`faq-${i}-header`}
                  sx={{
                    px: 0,
                    py: 1.5,
                    '& .MuiAccordionSummary-expandIconWrapper': { color: 'text.primary' },
                    '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)' },
                  }}
                >
                  <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.125rem', letterSpacing: '-0.01em', pr: 2 }}>
                    {item.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pt: 0, pb: 3 }}>
                  <Typography sx={{ color: 'text.secondary', maxWidth: 620 }}>
                    <Marked>{item.a}</Marked>
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
