import { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import { useColorScheme } from '@mui/material/styles';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import MenuRounded from '@mui/icons-material/MenuRounded';
import { useI18n } from '../i18n/LanguageContext';
import { CONTACT } from '../i18n/translations';

export const NAV = [
  { id: 'inicio', key: 'nav.home' },
  { id: 'servicios', key: 'nav.services' },
  { id: 'poderes', key: 'nav.powers' },
  { id: 'sobre-mi', key: 'nav.about' },
  { id: 'preguntas', key: 'nav.faq' },
  { id: 'contacto', key: 'nav.contact' },
];

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <Box
      role="group"
      aria-label={t('a11y.language')}
      sx={{ display: 'inline-flex', p: 0.5, borderRadius: 999, border: 1, borderColor: 'divider' }}
    >
      {['es', 'en'].map((code) => (
        <ButtonBase
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          sx={{
            px: 1.25,
            py: 0.5,
            borderRadius: 999,
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            color: lang === code ? 'ink.contrastText' : 'text.secondary',
            bgcolor: lang === code ? 'ink.main' : 'transparent',
            transition: 'background-color .25s ease, color .25s ease',
          }}
        >
          {code.toUpperCase()}
        </ButtonBase>
      ))}
    </Box>
  );
}

function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  const { t } = useI18n();
  const resolved = (mode === 'system' ? systemMode : mode) ?? 'light';
  const isDark = resolved === 'dark';
  return (
    <IconButton
      onClick={() => setMode(isDark ? 'light' : 'dark')}
      aria-label={isDark ? t('a11y.toLight') : t('a11y.toDark')}
      sx={{ border: 1, borderColor: 'divider', color: 'text.primary', width: 40, height: 40 }}
    >
      {isDark ? <LightModeOutlined fontSize="small" /> : <DarkModeOutlined fontSize="small" />}
    </IconButton>
  );
}

export default function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        backdropFilter: 'blur(14px)',
        bgcolor: scrolled ? 'rgba(var(--mui-palette-background-defaultChannel) / 0.82)' : 'background.default',
        borderBottom: 1,
        borderColor: scrolled ? 'divider' : 'transparent',
        color: 'text.primary',
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 80 }, gap: 2 }}>
          <Link
            href="#inicio"
            underline="none"
            color="inherit"
            sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.125rem' }, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}
          >
            {t('brand')}
          </Link>

          <Stack
            component="nav"
            direction="row"
            spacing={4}
            sx={{ flex: 1, justifyContent: 'center', display: { xs: 'none', lg: 'flex' } }}
          >
            {NAV.map((item) => (
              <Link
                key={item.id}
                href={`#${item.id}`}
                underline="none"
                color="text.primary"
                sx={{
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    bottom: -4,
                    height: 2,
                    width: '100%',
                    bgcolor: 'currentColor',
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform .25s ease',
                  },
                  '&:hover::after': { transform: 'scaleX(1)' },
                }}
              >
                {t(item.key)}
              </Link>
            ))}
          </Stack>

          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', ml: { xs: 'auto', lg: 0 } }}>
            <Box sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              <LanguageSwitch />
            </Box>
            <ThemeToggle />
            <Button
              href={CONTACT.phoneHref}
              variant="contained"
              color="primary"
              size="small"
              endIcon={<ArrowOutwardRounded />}
              sx={{ display: { xs: 'none', md: 'inline-flex' } }}
            >
              {t('call')}
            </Button>
            <IconButton
              onClick={() => setOpen(true)}
              aria-label={t('a11y.openMenu')}
              sx={{ display: { lg: 'none' }, color: 'text.primary' }}
            >
              <MenuRounded />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(86vw, 360px)', p: 3, bgcolor: 'background.default' } } }}
      >
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <LanguageSwitch />
          <IconButton onClick={() => setOpen(false)} aria-label={t('a11y.closeMenu')} sx={{ color: 'text.primary' }}>
            <CloseRounded />
          </IconButton>
        </Stack>
        <Stack component="nav" spacing={0.5}>
          {NAV.map((item, i) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              underline="none"
              color="text.primary"
              sx={{
                py: 1.5,
                fontSize: '1.6rem',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                borderBottom: 1,
                borderColor: 'divider',
                display: 'flex',
                gap: 2,
                alignItems: 'baseline',
              }}
            >
              <Box component="span" sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                0{i + 1}
              </Box>
              {t(item.key)}
            </Link>
          ))}
        </Stack>
        <Button
          href={CONTACT.phoneHref}
          variant="contained"
          color="primary"
          endIcon={<ArrowOutwardRounded />}
          sx={{ mt: 4, alignSelf: 'flex-start' }}
        >
          {t('call')}
        </Button>
      </Drawer>
    </AppBar>
  );
}
