import * as maplibregl from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';

// MapLibre 6 mencari worker di sebelah file bundelnya sendiri; setelah dibundel Vite file itu tidak ada,
// jadi arahkan ke salinan worker yang ikut dibangun.
maplibregl.setWorkerUrl(workerUrl);

export default maplibregl;
