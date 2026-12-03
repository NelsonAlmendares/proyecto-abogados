import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

/**
 * Pill-shaped tab bar for the practice areas (`services.areas`).
 * `idPrefix` keeps tab/panel ids unique when used in several sections;
 * the panel must have id `${idPrefix}-panel`.
 */
export default function AreaTabs({ areas, value, onChange, idPrefix, label, sx }) {
  return (
    <Tabs
      value={value}
      onChange={(_, v) => onChange(v)}
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      aria-label={label}
      sx={{
        minHeight: 0,
        '& .MuiTabs-indicator': { display: 'none' },
        '& .MuiTabs-flexContainer': { gap: 1 },
        ...sx,
      }}
    >
      {areas.map((a) => (
        <Tab
          key={a.id}
          value={a.id}
          label={a.label}
          id={`${idPrefix}-tab-${a.id}`}
          aria-controls={`${idPrefix}-panel`}
          disableRipple
          sx={{
            minHeight: 0,
            px: 2.5,
            py: 1.25,
            borderRadius: 999,
            border: 1,
            borderColor: 'divider',
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.95rem',
            color: 'text.primary',
            transition: 'background-color .3s ease, color .3s ease, border-color .3s ease',
            '&:hover': { borderColor: 'primary.main' },
            '&.Mui-selected': { bgcolor: 'primary.main', borderColor: 'primary.main', color: 'primary.contrastText' },
          }}
        />
      ))}
    </Tabs>
  );
}
