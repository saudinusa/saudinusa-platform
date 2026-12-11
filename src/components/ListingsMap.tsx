import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { FOCUS_EVENT, SELECT_EVENT } from '../lib/mapEvents';

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  name: string;
  type: string;
  color: string;
  label: string;
  place: string;
}


/** Peta MapLibre dengan tile gratis OpenFreeMap. Fokus awal: Indonesia sampai Arab Saudi. */
export default function ListingsMap({ points, rtl = false }: { points: MapPoint[]; rtl?: boolean }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current) return;

    const map = new maplibregl.Map({
      container: el.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [75, 8],
      zoom: 2,
      attributionControl: { compact: true },
      cooperativeGestures: false,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), rtl ? 'top-left' : 'top-right');

    const markers = new Map<string, { marker: maplibregl.Marker; dot: HTMLElement; popup: maplibregl.Popup }>();
    const bounds = new maplibregl.LngLatBounds();

    const setActive = (id: string | null) => {
      for (const [key, m] of markers) m.dot.classList.toggle('is-active', key === id);
    };

    for (const p of points) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'sn-marker';
      dot.style.setProperty('--c', p.color);
      dot.setAttribute('aria-label', p.name);

      const content = document.createElement('div');
      content.className = 'sn-popup';
      const label = document.createElement('span');
      label.className = 'sn-popup-type';
      label.style.color = p.color;
      label.textContent = p.label;
      const title = document.createElement('strong');
      title.textContent = p.name;
      const place = document.createElement('small');
      place.textContent = p.place;
      content.append(label, title, place);

      const popup = new maplibregl.Popup({ offset: 14, closeButton: false, maxWidth: '260px' }).setDOMContent(content);
      const marker = new maplibregl.Marker({ element: dot }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
      dot.addEventListener('click', () => {
        setActive(p.id);
        window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { id: p.id } }));
      });
      popup.on('close', () => dot.classList.remove('is-active'));
      markers.set(p.id, { marker, dot, popup });
      bounds.extend([p.lng, p.lat]);
    }

    if (points.length > 1) map.fitBounds(bounds, { padding: 60, maxZoom: 10, animate: false });
    else if (points.length === 1) map.jumpTo({ center: [points[0].lng, points[0].lat], zoom: 9 });

    const onFocus = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      const m = id ? markers.get(id) : undefined;
      if (!m) return;
      for (const other of markers.values()) if (other.popup.isOpen()) other.popup.remove();
      map.flyTo({ center: m.marker.getLngLat(), zoom: Math.max(map.getZoom(), 6), speed: 1.4 });
      m.marker.togglePopup();
      setActive(id!);
    };
    window.addEventListener(FOCUS_EVENT, onFocus);

    return () => {
      window.removeEventListener(FOCUS_EVENT, onFocus);
      map.remove();
    };
  }, [points, rtl]);

  return <div ref={el} className="sn-map" />;
}
