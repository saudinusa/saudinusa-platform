import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export interface MapPoint { id: string; lat: number; lng: number; name: string; type: string }

const colors: Record<string, string> = {
  umkm: '#0b6e4f', heritage_site: '#b5651d', community: '#1f5fa8', edu_tourism: '#7a3fa0', trade_partner: '#c8102e',
};

/** Peta MapLibre dengan tile gratis OpenFreeMap. Fokus awal: Indonesia sampai Arab Saudi. */
export default function ListingsMap({ points }: { points: MapPoint[] }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current) return;
    const map = new maplibregl.Map({
      container: el.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [75, 8],
      zoom: 2,
    });
    map.addControl(new maplibregl.NavigationControl(), 'top-right');

    const bounds = new maplibregl.LngLatBounds();
    for (const p of points) {
      const dot = document.createElement('div');
      dot.style.cssText = `width:14px;height:14px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.25);background:${colors[p.type] ?? '#333'};cursor:pointer`;
      const popup = new maplibregl.Popup({ offset: 10 }).setText(p.name);
      new maplibregl.Marker({ element: dot }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
      dot.addEventListener('click', () => document.getElementById(`l-${p.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
      bounds.extend([p.lng, p.lat]);
    }
    if (points.length > 1) map.fitBounds(bounds, { padding: 50, maxZoom: 10, animate: false });
    else if (points.length === 1) map.jumpTo({ center: [points[0].lng, points[0].lat], zoom: 9 });

    return () => map.remove();
  }, [points]);

  return <div ref={el} style={{ height: 560, borderRadius: 10, overflow: 'hidden', border: '1px solid #e3e3dc' }} />;
}
