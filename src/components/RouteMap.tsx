import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export interface RouteStop { n: number; lat: number; lng: number; title: string; sub: string }

/** Peta rute program: penanda bernomor + garis putus-putus mengikuti urutan itinerary. */
export default function RouteMap({ stops, color = '#7a3fa0', rtl = false }: { stops: RouteStop[]; color?: string; rtl?: boolean }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current || stops.length === 0) return;
    const map = new maplibregl.Map({
      container: el.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [stops[0].lng, stops[0].lat],
      zoom: 7,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), rtl ? 'top-left' : 'top-right');

    const bounds = new maplibregl.LngLatBounds();
    for (const s of stops) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'sn-stop';
      dot.style.setProperty('--c', color);
      dot.textContent = String(s.n);
      dot.setAttribute('aria-label', `${s.n}. ${s.title}`);
      const content = document.createElement('div');
      content.className = 'sn-popup';
      const title = document.createElement('strong');
      title.textContent = `${s.n}. ${s.title}`;
      const sub = document.createElement('small');
      sub.textContent = s.sub;
      content.append(title, sub);
      const popup = new maplibregl.Popup({ offset: 16, closeButton: false, maxWidth: '240px' }).setDOMContent(content);
      new maplibregl.Marker({ element: dot }).setLngLat([s.lng, s.lat]).setPopup(popup).addTo(map);
      bounds.extend([s.lng, s.lat]);
    }
    if (stops.length > 1) map.fitBounds(bounds, { padding: 48, maxZoom: 11, animate: false });

    map.on('load', () => {
      if (stops.length < 2) return;
      map.addSource('route', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: stops.map((s) => [s.lng, s.lat]) } },
      });
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': color, 'line-width': 3, 'line-opacity': 0.85, 'line-dasharray': [1.5, 1.5] },
      });
    });

    return () => map.remove();
  }, [stops, color, rtl]);

  return <div ref={el} className="sn-map" />;
}
