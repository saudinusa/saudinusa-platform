import { useEffect, useMemo, useRef, useState } from 'react';
import type { GeoJSONSource, Map as MlMap, MapGeoJSONFeature, Popup } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { PetaStrings } from '../i18n/peta';

type Country = 'ID' | 'SA';

export interface PetaItem {
  id: string;
  slug: string;
  type: string;
  country: Country;
  name: string;
  summary: string;
  place: string;
  verified: boolean;
  lat: number;
  lng: number;
}

export interface PetaType { key: string; label: string; color: string }

interface Props {
  items: PetaItem[];
  types: PetaType[];
  lang: string;
  rtl: boolean;
  s: PetaStrings;
  initial: { types: string[]; country: Country | null; q: string };
}

/** Ikon garis 24×24, sama dengan Icon.astro. */
const icons: Record<string, string> = {
  umkm: '<path d="M3 9l1.6-5h14.8L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/><path d="M10 21v-5h4v5"/>',
  heritage_site: '<path d="M3 21h18"/><path d="M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9"/><path d="M3 12h18L12 4z"/>',
  community: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.2A6.5 6.5 0 0 1 21.5 20"/>',
  edu_tourism: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  trade_partner: '<path d="M7 4L3 8l4 4"/><path d="M3 8h14"/><path d="M17 20l4-4-4-4"/><path d="M21 16H7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  verified: '<path d="M12 2.5l2.4 1.8 3-.1.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.1L12 21.5l-2.4-1.8-3 .1-.9-2.9-2.4-1.8 1-2.8-1-2.8 2.4-1.8.9-2.9 3 .1z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  map: '<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
};

const svgAttrs = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const iconHtml = (name: string, size = 18) => `<svg width="${size}" height="${size}" ${svgAttrs}>${icons[name] ?? ''}</svg>`;

function Ic({ name, size = 18, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] ?? '' }} />
  );
}

const norm = (v: string) => v.toLowerCase().normalize('NFKD').replace(/[̀-ًͯ-ٟ]/g, '');

const INITIAL_VIEW = { center: [75, 8] as [number, number], zoom: 2 };

/** Peta penuh semua entri direktori: filter jenis/negara/kata kunci, klaster, popup ke halaman detail. */
export default function PetaExplorer({ items, types, lang, rtl, s, initial }: Props) {
  const allKeys = useMemo(() => types.map((t) => t.key), [types]);
  const [active, setActive] = useState<Set<string>>(() => new Set(initial.types.length ? initial.types : allKeys));
  const [country, setCountry] = useState<Country | null>(initial.country);
  const [q, setQ] = useState(initial.q);
  const [selected, setSelected] = useState<string | null>(null);
  const [view, setView] = useState<'map' | 'list'>('map');
  const [ready, setReady] = useState(false);

  const mapEl = useRef<HTMLDivElement>(null);
  const listEl = useRef<HTMLUListElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const popupRef = useRef<Popup | null>(null);
  const mlRef = useRef<typeof import('maplibre-gl') | null>(null);
  const flyOnSelect = useRef(false);

  const typeMap = useMemo(() => new Map(types.map((t) => [t.key, t])), [types]);
  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);

  const base = useMemo(() => {
    const k = norm(q.trim());
    return items.filter((i) => (!country || i.country === country) && (!k || norm(`${i.name} ${i.place} ${i.summary}`).includes(k)));
  }, [items, country, q]);
  const filtered = useMemo(() => base.filter((i) => active.has(i.type)), [base, active]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const i of base) c[i.type] = (c[i.type] ?? 0) + 1;
    return c;
  }, [base]);

  const isDefault = active.size === allKeys.length && !country && !q.trim();

  const geojson = useMemo(() => ({
    type: 'FeatureCollection' as const,
    features: filtered.map((i) => ({
      type: 'Feature' as const,
      id: i.id,
      properties: { id: i.id, color: typeMap.get(i.type)?.color ?? '#0b6e4f' },
      geometry: { type: 'Point' as const, coordinates: [i.lng, i.lat] },
    })),
  }), [filtered, typeMap]);

  // Simpan filter di URL supaya bisa dibagikan.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (active.size !== allKeys.length) sp.set('type', [...active].join(','));
    if (country) sp.set('country', country);
    if (q.trim()) sp.set('q', q.trim());
    const qs = sp.toString();
    history.replaceState(null, '', `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`);
  }, [active, country, q, allKeys.length]);

  const fitTo = (list: PetaItem[], animate = true) => {
    const map = mapRef.current;
    const ml = mlRef.current;
    if (!map || !ml) return;
    if (list.length === 0) return;
    if (list.length === 1) {
      map.easeTo({ center: [list[0].lng, list[0].lat], zoom: Math.max(map.getZoom(), 8), duration: animate ? 600 : 0 });
      return;
    }
    const b = new ml.LngLatBounds();
    for (const i of list) b.extend([i.lng, i.lat]);
    const wide = map.getContainer().clientWidth > 640;
    map.fitBounds(b, { padding: wide ? 70 : 40, maxZoom: 10, duration: animate ? 700 : 0 });
  };

  // Buat peta sekali.
  useEffect(() => {
    let cancelled = false;
    let map: MlMap | null = null;
    (async () => {
      const ml = (await import('../lib/maplibre')).default;
      if (cancelled || !mapEl.current) return;
      mlRef.current = ml;
      map = new ml.Map({
        container: mapEl.current,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: INITIAL_VIEW.center,
        zoom: INITIAL_VIEW.zoom,
        attributionControl: { compact: true },
        dragRotate: false,
      });
      mapRef.current = map;
      map.touchZoomRotate.disableRotation();
      map.addControl(new ml.NavigationControl({ showCompass: false }), rtl ? 'top-left' : 'top-right');
      map.addControl(new ml.GeolocateControl({ positionOptions: { enableHighAccuracy: false }, fitBoundsOptions: { maxZoom: 9 } }), rtl ? 'top-left' : 'top-right');
      map.addControl(new ml.ScaleControl({ maxWidth: 100 }), rtl ? 'bottom-right' : 'bottom-left');

      map.on('load', () => {
        if (!map) return;
        map.addSource('listings', { type: 'geojson', data: { type: 'FeatureCollection', features: [] }, cluster: true, clusterRadius: 46, clusterMaxZoom: 11 });
        map.addLayer({
          id: 'clusters', type: 'circle', source: 'listings', filter: ['has', 'point_count'],
          paint: {
            'circle-color': '#0b6e4f',
            'circle-radius': ['step', ['get', 'point_count'], 17, 10, 22, 50, 28],
            'circle-stroke-width': 4,
            'circle-stroke-color': 'rgba(201, 162, 39, 0.55)',
          },
        });
        map.addLayer({
          id: 'cluster-count', type: 'symbol', source: 'listings', filter: ['has', 'point_count'],
          layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-allow-overlap': true },
          paint: { 'text-color': '#ffffff' },
        });
        map.addLayer({
          id: 'point-halo', type: 'circle', source: 'listings', filter: ['all', ['!', ['has', 'point_count']], ['==', ['get', 'id'], '']],
          paint: { 'circle-radius': 18, 'circle-color': ['get', 'color'], 'circle-opacity': 0.22 },
        });
        map.addLayer({
          id: 'points', type: 'circle', source: 'listings', filter: ['!', ['has', 'point_count']],
          paint: {
            'circle-color': ['get', 'color'],
            'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 7, 10, 10],
            'circle-stroke-width': 3,
            'circle-stroke-color': '#ffffff',
          },
        });

        map.on('click', 'clusters', async (e) => {
          const f = e.features?.[0] as MapGeoJSONFeature | undefined;
          if (!f || !map) return;
          const src = map.getSource('listings') as GeoJSONSource;
          const zoom = await src.getClusterExpansionZoom(f.properties.cluster_id as number);
          map.easeTo({ center: (f.geometry as { coordinates: number[] }).coordinates as [number, number], zoom: zoom + 0.3 });
        });
        map.on('click', 'points', (e) => {
          const id = e.features?.[0]?.properties?.id as string | undefined;
          if (!id) return;
          flyOnSelect.current = false;
          setSelected(id);
        });
        map.on('click', (e) => {
          if (!map) return;
          const hit = map.queryRenderedFeatures(e.point, { layers: ['clusters', 'points'] });
          if (hit.length === 0) setSelected(null);
        });
        for (const layer of ['clusters', 'points']) {
          map.on('mouseenter', layer, () => { if (map) map.getCanvas().style.cursor = 'pointer'; });
          map.on('mouseleave', layer, () => { if (map) map.getCanvas().style.cursor = ''; });
        }
        setReady(true);
      });
    })();
    return () => {
      cancelled = true;
      popupRef.current?.remove();
      map?.remove();
      mapRef.current = null;
    };
  }, [rtl]);

  // Data berubah: perbarui sumber dan arahkan peta.
  const firstFit = useRef(true);
  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;
    (map.getSource('listings') as GeoJSONSource | undefined)?.setData(geojson);
    if (selected && !filtered.some((i) => i.id === selected)) setSelected(null);
    fitTo(filtered, !firstFit.current);
    firstFit.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, geojson]);

  // Entri terpilih: sorot titik, buka popup, sorot kartu.
  useEffect(() => {
    const map = mapRef.current;
    const ml = mlRef.current;
    if (!ready || !map || !ml) return;
    map.setFilter('point-halo', ['all', ['!', ['has', 'point_count']], ['==', ['get', 'id'], selected ?? '']]);
    const old = popupRef.current;
    popupRef.current = null;
    old?.remove();
    const it = selected ? byId.get(selected) : undefined;
    if (!it) return;
    const t = typeMap.get(it.type);

    const box = document.createElement('div');
    box.className = 'pm-pop';
    const head = document.createElement('span');
    head.className = 'pm-pop-type';
    head.style.color = t?.color ?? '';
    head.innerHTML = iconHtml(it.type, 14);
    head.append(t?.label ?? it.type);
    const title = document.createElement('strong');
    title.textContent = it.name;
    const place = document.createElement('small');
    place.innerHTML = `<span class="flag flag-${it.country}"></span>`;
    place.append(it.place);
    box.append(head, title, place);
    if (it.summary) {
      const p = document.createElement('p');
      p.textContent = it.summary;
      box.append(p);
    }
    const a = document.createElement('a');
    a.className = 'pm-pop-link';
    a.href = `/${lang}/direktori/${it.slug}`;
    a.textContent = s.detail;
    a.insertAdjacentHTML('beforeend', iconHtml('arrow', 15));
    box.append(a);

    const popup = new ml.Popup({ offset: 14, maxWidth: '280px', closeButton: true, closeOnClick: false, focusAfterOpen: false })
      .setLngLat([it.lng, it.lat]).setDOMContent(box).addTo(map);
    popup.on('close', () => { if (popupRef.current === popup) setSelected(null); });
    popupRef.current = popup;

    if (flyOnSelect.current) {
      map.flyTo({ center: [it.lng, it.lat], zoom: Math.max(map.getZoom(), 12), speed: 1.5 });
    }
    flyOnSelect.current = false;

    const li = listEl.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(it.id)}"]`);
    if (li && listEl.current) {
      const top = li.offsetTop - listEl.current.offsetTop - 8;
      listEl.current.scrollTo({ top, behavior: 'smooth' });
    }
  }, [selected, ready, byId, typeMap, lang, s.detail]);

  const toggleType = (key: string) => {
    setActive((prev) => {
      const next = new Set(prev);
      // Dari "semua aktif", klik pertama memilih jenis itu saja.
      if (prev.size === allKeys.length) return new Set([key]);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next.size === 0 ? new Set(allKeys) : next;
    });
  };

  const focusItem = (id: string) => {
    flyOnSelect.current = true;
    setView('map');
    if (selected === id) {
      const it = byId.get(id);
      if (it) mapRef.current?.flyTo({ center: [it.lng, it.lat], zoom: Math.max(mapRef.current.getZoom(), 12), speed: 1.5 });
      return;
    }
    setSelected(id);
  };

  const reset = () => { setActive(new Set(allKeys)); setCountry(null); setQ(''); setSelected(null); };

  const dirHref = (() => {
    const sp = new URLSearchParams();
    if (active.size === 1) sp.set('type', [...active][0]);
    if (country) sp.set('country', country);
    if (q.trim()) sp.set('q', q.trim());
    const qs = sp.toString();
    return `/${lang}/direktori${qs ? `?${qs}` : ''}`;
  })();

  return (
    <div className={`pm ${view === 'list' ? 'pm-show-list' : 'pm-show-map'}`}>
      <aside className="pm-panel" aria-label={s.title}>
        <div className="pm-filters">
          <label className="pm-search">
            <span className="sr-only">{s.search}</span>
            <Ic name="search" />
            <input type="search" value={q} placeholder={s.search} maxLength={60} autoComplete="off" enterKeyHint="search"
              onChange={(e) => setQ(e.target.value)} />
            {q && <button type="button" className="pm-clear" onClick={() => setQ('')} aria-label={s.reset}><Ic name="close" size={16} /></button>}
          </label>

          <div className="pm-group" role="group" aria-label={s.types}>
            <span className="pm-label">{s.types}</span>
            <div className="pm-types">
              {types.map((t) => {
                const on = active.has(t.key);
                return (
                  <button key={t.key} type="button" className={`pm-type t-${t.key}${on ? ' on' : ''}`} aria-pressed={on} onClick={() => toggleType(t.key)}>
                    <span className="pm-dot" style={{ background: t.color }} />
                    <span className="pm-type-name">{t.label}</span>
                    <span className="pm-type-n">{counts[t.key] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pm-group" role="group" aria-label={s.country}>
            <span className="pm-label">{s.country}</span>
            <div className="pm-seg">
              <button type="button" aria-pressed={!country} onClick={() => setCountry(null)}><Ic name="globe" size={16} />{s.all}</button>
              <button type="button" aria-pressed={country === 'ID'} onClick={() => setCountry('ID')}><span className="flag flag-ID" />{s.ID}</button>
              <button type="button" aria-pressed={country === 'SA'} onClick={() => setCountry('SA')}><span className="flag flag-SA" />{s.SA}</button>
            </div>
          </div>
        </div>

        <div className="pm-head">
          <span aria-live="polite"><b>{filtered.length}</b> {s.of} {items.length} {s.shown}</span>
          {!isDefault && <button type="button" className="pm-reset" onClick={reset}>{s.reset}</button>}
        </div>

        <ul className="pm-list" ref={listEl}>
          {filtered.length === 0 && (
            <li className="pm-empty">
              <Ic name="map" size={30} />
              <p>{s.empty}</p>
              <button type="button" className="pm-reset" onClick={reset}>{s.reset}</button>
            </li>
          )}
          {filtered.map((i) => {
            const t = typeMap.get(i.type);
            return (
              <li key={i.id} data-id={i.id} className={`pm-item t-${i.type}${selected === i.id ? ' is-active' : ''}`}>
                <button type="button" className="pm-item-btn" onClick={() => focusItem(i.id)} aria-label={`${i.name}: ${s.showOnMap}`} />
                <span className="type-icon"><Ic name={i.type} size={20} /></span>
                <div className="pm-item-body">
                  <span className="type-label">{t?.label}</span>
                  <h2>
                    {i.name}
                    {i.verified && <span className="pm-badge" title={s.verified}><Ic name="verified" size={15} /></span>}
                  </h2>
                  <span className="pm-where"><span className={`flag flag-${i.country}`} />{i.place}</span>
                </div>
                <a className="pm-go" href={`/${lang}/direktori/${i.slug}`} aria-label={`${s.detail}: ${i.name}`}>
                  <Ic name="arrow" size={18} className="flip" />
                </a>
              </li>
            );
          })}
        </ul>
        <a className="pm-dir link-arrow" href={dirHref}>{s.toDirectory}<Ic name="arrow" size={16} className="flip" /></a>
      </aside>

      <div className="pm-map-wrap">
        <div ref={mapEl} className="pm-map" />
        {!ready && <div className="pm-loading"><span className="pm-spin" />{s.loading}</div>}
        <button type="button" className="pm-fit" onClick={() => fitTo(filtered)} disabled={filtered.length === 0}>
          <Ic name="expand" size={16} />{s.fit}
        </button>
      </div>

      <button type="button" className="pm-toggle" onClick={() => setView(view === 'map' ? 'list' : 'map')}>
        <Ic name={view === 'map' ? 'list' : 'map'} size={18} />
        {view === 'map' ? `${s.list} (${filtered.length})` : s.mapView}
      </button>
    </div>
  );
}
