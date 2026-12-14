(function () {
  if (window.__rqHospLoaded) return;
  window.__rqHospLoaded = true;

  const CITY_HOSPITALS = {
    mumbai: [
      { name: 'KEM Hospital, Parel', lat: 19.0025, lng: 72.8419 },
      { name: 'Lilavati Hospital, Bandra', lat: 19.0510, lng: 72.8286 },
      { name: 'Kokilaben Hospital, Andheri', lat: 19.1313, lng: 72.8250 }
    ],
    navi_mumbai: [
      { name: 'MGM Hospital, Vashi', lat: 19.0760, lng: 72.9985 },
      { name: 'Fortis Hiranandani, Vashi', lat: 19.0706, lng: 72.9937 },
      { name: 'Apollo Hospitals, Belapur', lat: 19.0222, lng: 73.0297 }
    ],
    pune: [
      { name: 'Ruby Hall Clinic', lat: 18.5336, lng: 73.8774 },
      { name: 'Jehangir Hospital', lat: 18.5305, lng: 73.8760 },
      { name: 'Sahyadri Hospital, Deccan', lat: 18.5158, lng: 73.8415 }
    ],
    bengaluru: [
      { name: 'Manipal Hospital, HAL', lat: 12.9592, lng: 77.6480 },
      { name: "St. John's Medical College", lat: 12.9295, lng: 77.6203 },
      { name: 'Apollo Hospital, Bannerghatta', lat: 12.8959, lng: 77.5985 }
    ],
    delhi: [
      { name: 'AIIMS New Delhi', lat: 28.5672, lng: 77.2100 },
      { name: 'Safdarjung Hospital', lat: 28.5681, lng: 77.2061 },
      { name: 'Max Super Speciality, Saket', lat: 28.5275, lng: 77.2121 }
    ]
  };

  function getHospitals(locKey, center) {
    if (CITY_HOSPITALS[locKey]) return CITY_HOSPITALS[locKey];
    const [clat, clng] = center;
    return [
      { name: 'City Civil Hospital (2.1 km)', lat: clat + 0.015, lng: clng + 0.012 },
      { name: 'Apollo Multi-Speciality (3.6 km)', lat: clat - 0.022, lng: clng + 0.024 },
      { name: 'Apex Trauma Center (5.2 km)', lat: clat + 0.031, lng: clng - 0.028 }
    ];
  }

  function haversineKm(a, b) {
    const R = 6371, dLat = (b[0] - a[0]) * Math.PI / 180, dLon = (b[1] - a[1]) * Math.PI / 180;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  const bar = document.createElement('div');
  bar.id = 'rqHospBar';
  bar.style.cssText = 'position:absolute;top:12px;right:12px;z-index:500;background:rgba(9,16,32,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:12px;padding:8px 10px;color:#e2e8f0;font-family:Inter,sans-serif;font-size:12px;backdrop-filter:blur(8px);max-width:310px;box-shadow:0 8px 24px rgba(0,0,0,0.45);';
  bar.innerHTML = `
    <div style="display:flex;gap:6px;align-items:center;">
      <select id="rqHospSelect" style="flex:1;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 7px;font-size:11px;outline:none;"></select>
      <button id="rqHospRunBtn" style="background:#e11d48;color:#fff;border:none;border-radius:8px;padding:6px 10px;font-weight:700;font-size:11px;cursor:pointer;white-space:nowrap;">🚑 Run on Map</button>
    </div>
    <div id="rqHospHud" style="margin-top:6px;font-size:11px;color:#94a3b8;line-height:1.35;">Select a hospital to run live Green-Wave corridor on Google Maps.</div>
  `;

  function mountBar() {
    const gis = document.getElementById('gisMap');
    if (gis && !document.getElementById('rqHospBar')) {
      gis.appendChild(bar);
      refreshHospitals();
    }
  }

  function refreshHospitals() {
    const sel = document.getElementById('rqHospSelect');
    const loc = window.__rqGetLoc ? window.__rqGetLoc() : { center: [19.076, 72.8777] };
    const key = (document.getElementById('locationSelect') || {}).value || 'mumbai';
    if (!sel) return;
    const list = getHospitals(key, loc.center || [19.076, 72.8777]);
    sel.innerHTML = list.map((h, i) => `<option value="${i}">🏥 ${h.name}</option>`).join('');
  }

  let runTimer = null, layerGroup = null;

  async function runHospitalCorridor() {
    const map = window.__rqLeaflet ? window.__rqLeaflet() : null;
    if (!map || !window.L) return;
    if (runTimer) { clearInterval(runTimer); runTimer = null; }
    if (!layerGroup) layerGroup = L.layerGroup().addTo(map);
    layerGroup.clearLayers();

    const loc = window.__rqGetLoc ? window.__rqGetLoc() : { center: [19.076, 72.8777] };
    const key = (document.getElementById('locationSelect') || {}).value || 'mumbai';
    const list = getHospitals(key, loc.center || [19.076, 72.8777]);
    const idx = Number((document.getElementById('rqHospSelect') || {}).value || 0);
    const hosp = list[idx] || list[0];
    const start = [loc.center[0] - 0.014, loc.center[1] - 0.016];
    const end = [hosp.lat, hosp.lng];
    const hud = document.getElementById('rqHospHud');
    hud.innerHTML = `<span style="color:#38bdf8;">Fetching real road route to ${hosp.name}...</span>`;

    let coords = [start, [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2], end];
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.routes && data.routes[0]) {
        coords = data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      }
    } catch (_) {}

    let totalKm = 0;
    for (let i = 1; i < coords.length; i++) totalKm += haversineKm(coords[i - 1], coords[i]);
    totalKm = Math.max(0.5, totalKm);

    L.polyline(coords, { color: '#10b981', weight: 6, opacity: 0.75 }).addTo(layerGroup);
    L.marker(end, { icon: L.divIcon({ html: '<div style="font-size:20px;">🏥</div>', className: '', iconSize: [24, 24] }) }).addTo(layerGroup).bindTooltip(hosp.name);

    const sigIdxs = [0.2, 0.4, 0.6, 0.8].map((p) => Math.floor(p * (coords.length - 1)));
    const sigMarkers = sigIdxs.map((si) => L.circleMarker(coords[si], { radius: 7, color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.9 }).addTo(layerGroup));
    const cars = [0.15, 0.28, 0.45, 0.62, 0.78].map((p) => {
      const ci = Math.floor(p * (coords.length - 1));
      return { idx: ci, base: coords[ci], cleared: false, marker: L.circleMarker(coords[ci], { radius: 5, color: '#38bdf8', fillColor: '#38bdf8', fillOpacity: 0.9 }).addTo(layerGroup) };
    });

    const amb = L.marker(coords[0], { icon: L.divIcon({ html: '<div style="font-size:22px;filter:drop-shadow(0 0 8px #f43f5e);">🚑</div>', className: '', iconSize: [26, 26] }) }).addTo(layerGroup);
    map.fitBounds(L.latLngBounds(coords), { padding: [36, 36] });

    let step = 0;
    const totalSteps = Math.max(coords.length - 1, 1);
    const inc = Math.max(1, Math.floor(totalSteps / 90));
    runTimer = setInterval(() => {
      step = Math.min(totalSteps, step + inc);
      amb.setLatLng(coords[step]);
      const remKm = (totalKm * (1 - step / totalSteps)).toFixed(2);

      let greenCount = 0;
      sigIdxs.forEach((si, k) => {
        if (step >= si - Math.floor(totalSteps * 0.14)) {
          sigMarkers[k].setStyle({ color: '#10b981', fillColor: '#10b981' });
          greenCount++;
        }
      });
      cars.forEach((c) => {
        if (!c.cleared && step >= c.idx - Math.floor(totalSteps * 0.12)) {
          c.cleared = true;
          c.marker.setLatLng([c.base[0] + 0.00035, c.base[1] + 0.00035]);
          c.marker.setStyle({ color: '#94a3b8', fillColor: '#94a3b8', fillOpacity: 0.5 });
        }
      });

      if (step >= totalSteps) {
        clearInterval(runTimer);
        runTimer = null;
        hud.innerHTML = `<strong style="color:#34d399;">✅ Reached ${hosp.name}!</strong><br>${totalKm.toFixed(2)} km cleared • ${greenCount}/4 signals Green-Waved`;
      } else {
        hud.innerHTML = `<strong style="color:#fb7185;">🚑 Running → ${hosp.name}</strong><br>Left: <strong>${remKm} km</strong> / ${totalKm.toFixed(2)} km • Signals Green: <strong>${greenCount}/4</strong> • Traffic Clearing`;
      }
    }, 90);
  }

  document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'rqHospRunBtn') runHospitalCorridor();
  });
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'locationSelect') setTimeout(refreshHospitals, 100);
  });
  setInterval(mountBar, 1000);
})();
