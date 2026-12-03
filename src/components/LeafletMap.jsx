import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { NAVY } from '../theme';

// Inline SVG pin so we don't depend on Leaflet's default marker PNGs
// (which break under bundlers without extra config).
const pinIcon = L.divIcon({
  className: 'vp-pin',
  html: `<svg width="40" height="52" viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 0C9 0 0 8.8 0 19.7 0 34.5 20 52 20 52s20-17.5 20-32.3C40 8.8 31 0 20 0z" fill="${NAVY}"/>
    <circle cx="20" cy="19.5" r="7" fill="#fff"/></svg>`,
  iconSize: [40, 52],
  iconAnchor: [20, 52],
  popupAnchor: [0, -46],
});

/**
 * Free interactive mini-map: Leaflet + Esri World Street Map tiles (no API key).
 */
export default function LeafletMap({ center, popup, label, zoom = 16 }) {
  const containerRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
      attributionControl: true,
    });
    // Esri World Street Map: keyless and doesn't depend on the Referer header
    // (openstreetmap.org tiles show "Access blocked" without one; CARTO now
    // requires an API key).
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution:
        'Tiles &copy; <a href="https://www.esri.com">Esri</a> &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
    }).addTo(map);
    markerRef.current = L.marker(center, { icon: pinIcon, title: label }).addTo(map);

    // Keep the map sized correctly when its container changes width.
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      map.remove();
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Popup text follows the active language without re-creating the map.
  useEffect(() => {
    markerRef.current?.bindPopup(popup);
  }, [popup]);

  return (
    <Box
      ref={containerRef}
      role="region"
      aria-label={label}
      sx={{
        width: '100%',
        height: { xs: 300, sm: 380, md: '100%' },
        minHeight: { md: 460 },
        borderRadius: { xs: '28px', md: '40px' },
        overflow: 'hidden',
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.alt',
        zIndex: 0,
        '& .vp-pin': { background: 'none', border: 0 },
        '& .leaflet-popup-content-wrapper': { borderRadius: '16px', fontFamily: 'inherit' },
        '& .leaflet-popup-content': { fontSize: '0.875rem', lineHeight: 1.5, m: '12px 16px' },
        // Dark mode: invert the raster tiles so the map matches the theme.
        '[data-theme="dark"] & .leaflet-tile': {
          filter: 'invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9)',
        },
        '[data-theme="dark"] & .leaflet-control-attribution': { bgcolor: 'rgba(30,30,30,.8)', color: '#bbb' },
        '[data-theme="dark"] & .leaflet-control-attribution a': { color: '#ddd' },
      }}
    />
  );
}
