// Manejo de UI, búsqueda y mapa con Leaflet
let map;
let markersLayer;
let userMarker; // marcador del usuario

function initMap() {
  map = L.map('map').setView([-34.50, -58.62], 11);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  markersLayer = L.layerGroup().addTo(map);
  renderMarkers(CENTROS);
  renderList(CENTROS);
  fitToMarkers(CENTROS);
}

function renderMarkers(items) {
  markersLayer.clearLayers();
  items.forEach(c => {
    const marker = L.circleMarker([c.lat, c.lng], {
      radius: 8,
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8,
      color: c.tipo === "Fijo" ? '#3fb950' : '#d29922',
      fillColor: c.tipo === "Fijo" ? '#238636' : '#b08800'
    });
    marker.bindPopup(`
      <strong>${c.nombre}</strong><br/>
      <span>${c.tipo}</span><br/>
      <small>${c.localidad} — ${c.direccion}</small><br/>
      <small>Horario: ${c.horario}</small>
      ${c.distancia ? `<br/><small>Distancia: ${c.distancia.toFixed(2)} km</small>` : ''}
    `);
    marker.addTo(markersLayer);
  });
}

function renderList(items) {
  const list = document.getElementById('resultsList');
  const count = document.getElementById('resultsCount');
  list.innerHTML = '';
  count.textContent = items.length;

  items.forEach(c => {
    const li = document.createElement('li');
    li.className = 'results-item';
    li.innerHTML = `
      <h3>${c.nombre} <span class="badge">${c.tipo}</span></h3>
      <div class="meta">${c.localidad} — ${c.direccion}</div>
      <div class="meta">Horario: ${c.horario}</div>
      ${c.distancia ? `<div class="meta">Distancia: ${c.distancia.toFixed(2)} km</div>` : ''}
    `;
    li.addEventListener('click', () => {
      map.setView([c.lat, c.lng], 15);
    });
    list.appendChild(li);
  });
}

function fitToMarkers(items) {
  if (!items.length) return;
  const bounds = L.latLngBounds(items.map(c => [c.lat, c.lng]));
  map.fitBounds(bounds.pad(0.2));
}


// aplica filtros por busqueda

function doSearch() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  const tipo = document.getElementById('tipo').value;
  const localidad = document.getElementById('localidad').value;
  //const abierto = document.getElementById('abierto').value;

  const ahora = new Date();
  const horaActual = ahora.getHours() + ahora.getMinutes() / 60;

  const filtered = CENTROS.filter(c => {
    const matchesQ = !q || [c.nombre, c.localidad, c.direccion].join(' ').toLowerCase().includes(q);
    const matchesTipo = (tipo === 'todos') || c.tipo === tipo;
    const matchesLoc = (localidad === 'todas') || c.localidad === localidad;
    

    return matchesQ && matchesTipo && matchesLoc;
  });

  renderMarkers(filtered);
  renderList(filtered);
  fitToMarkers(filtered);
}


function resetFilters() {
  document.getElementById('q').value = '';
  document.getElementById('tipo').value = 'todos';
  document.getElementById('localidad').value = 'todas';
  document.getElementById('abierto').value = 'todos';
  renderMarkers(CENTROS);
  renderList(CENTROS);
  fitToMarkers(CENTROS);
}

// ---------------- EVENTOS ----------------

window.addEventListener('DOMContentLoaded', () => {
  initMap();
  document.getElementById('btnBuscar').addEventListener('click', doSearch);
  document.getElementById('btnReset').addEventListener('click', resetFilters);

  //Evento al presionar el boton "Usar mi ubicacion"
  

    

  });

