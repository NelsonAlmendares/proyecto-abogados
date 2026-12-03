import Box from '@mui/material/Box';
import { PASTELS } from '../theme';

const PATTERNS = {
  a: [
    [1, 0, 1],
    [1, 1, 0],
    [0, 1, 1],
  ],
  b: [
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [1, 0, 0, 1],
  ],
  c: [
    [0, 1],
    [1, 1],
    [1, 0],
  ],
};

/** Cluster of abstract "pixel" squares used in corners and dividers. */
export function PixelCluster({ pattern = 'a', size = 14, color = 'text.primary', sx }) {
  const rows = PATTERNS[pattern];
  return (
    <Box
      aria-hidden
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(${rows[0].length}, ${size}px)`,
        gridAutoRows: `${size}px`,
        pointerEvents: 'none',
        ...sx,
      }}
    >
      {rows.flat().map((on, i) => (
        <Box key={i} sx={{ bgcolor: on ? color : 'transparent', transition: 'background-color .4s ease' }} />
      ))}
    </Box>
  );
}

/** Small overlapping pastel circles (only place pastels are used). */
export function PastelCircles({ size = 56, sx }) {
  const colors = [PASTELS.mint, PASTELS.lavender, PASTELS.peach, PASTELS.yellow];
  return (
    <Box aria-hidden sx={{ display: 'flex', ...sx }}>
      {colors.map((c, i) => (
        <Box
          key={c}
          sx={{
            width: size,
            height: size,
            borderRadius: '50%',
            bgcolor: c,
            ml: i === 0 ? 0 : `-${size * 0.32}px`,
            mixBlendMode: 'multiply',
            '[data-theme="dark"] &': { mixBlendMode: 'normal', opacity: 0.9 },
          }}
        />
      ))}
    </Box>
  );
}

/**
 * Renders copy and highlights placeholder markers like [COMPLETAR] or
 * [VERIFICAR] so the client can spot them. Remove once all are filled.
 */
export function Marked({ children }) {
  if (typeof children !== 'string') return children;
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? (
      <Box
        key={i}
        component="mark"
        sx={{ bgcolor: PASTELS.yellow, color: '#111111', px: 0.5, borderRadius: '4px', fontWeight: 600 }}
      >
        {part}
      </Box>
    ) : (
      part
    ),
  );
}

export function Eyebrow({ children, sx }) {
  return (
    <Box
      component="p"
      sx={{
        m: 0,
        mb: 2.5,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        typography: 'overline',
        color: 'text.secondary',
        '&::before': { content: '""', width: 8, height: 8, bgcolor: 'primary.main', '[data-theme="dark"] &': { bgcolor: 'text.primary' } },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
