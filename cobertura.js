/* SIGOP — camada de Cobertura (lógica do GIOP). Standalone, sobre dados
   FICTÍCIOS (dados-cobertura-exemplo.js). Na solução final, lê as trilhas
   reais (Geocar/Firestore) e a malha do GeoItajaí. */
(function () {
  const D = window.SIGOP_DADOS;
  const $ = s => document.querySelector(s);
  const corBairro = c => c >= 0.7 ? "#1fa463" : c >= 0.45 ? "#eab308" : c >= 0.25 ? "#f97316" : "#e5484d";

  const map = L.map("map").setView(D.CENTRO, 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "© OpenStreetMap (teste; na solução final, GeoItajaí)"
  }).addTo(map);

  // Bairros por cobertura
  D.BAIRROS.forEach(b => {
    L.polygon(b.poly, { color: corBairro(b.cobertura), weight: 1.5, fillOpacity: 0.28 })
      .bindPopup(`<b>${b.nome}</b><br>Cobertura: ${(b.cobertura * 100).toFixed(0)}%<br>${b.passagens} passagens`)
      .addTo(map);
  });
  // Trajetos
  D.VIATURAS.forEach(v => {
    L.polyline(v.trajeto.map(p => [p[0], p[1]]), { color: "#3b82f6", weight: 2, opacity: 0.55 }).addTo(map);
  });
  // Corredores comerciais (verde = cumpriu as passagens previstas)
  D.CORREDORES.forEach(c => {
    const ok = c.passagens >= c.previstas;
    L.polyline(c.linha.map(p => [p[0], p[1]]), { color: ok ? "#1fa463" : "#f97316", weight: 4, opacity: 0.8 })
      .bindPopup(`<b>${c.nome}</b><br>Passagens: ${c.passagens}/${c.previstas}`).addTo(map);
  });
  // Paradas recorrentes (>=10 min)
  D.PARADAS.forEach(p => {
    L.circleMarker([p.lat, p.lon], {
      radius: 7, color: "#fff", weight: 1,
      fillColor: p.obrigatoria ? "#3b82f6" : "#a855f7", fillOpacity: 1
    }).bindPopup(`<b>${p.local}</b><br>${p.minutos} min · ${p.viatura}${p.obrigatoria ? "<br>parada obrigatória" : ""}`).addTo(map);
  });

  // Painel: tabelas
  const menor = [...D.BAIRROS].sort((a, b) => a.cobertura - b.cobertura);
  const tb = menor.map(b =>
    `<tr><td>${b.nome}</td><td><span class="dot" style="background:${corBairro(b.cobertura)}"></span>${(b.cobertura * 100).toFixed(0)}%</td><td>${b.passagens}</td></tr>`).join("");
  const cor = D.CORREDORES.map(c => `<tr><td>${c.nome}</td><td>${c.passagens}/${c.previstas}</td></tr>`).join("");
  const par = [...D.PARADAS].sort((a, b) => b.minutos - a.minutos).map(p =>
    `<tr><td>${p.local}</td><td>${p.minutos} min</td><td>${p.viatura}</td></tr>`).join("");
  $("#painel").innerHTML = `<h3>Cobertura do patrulhamento</h3>
    <h4>Bairros por cobertura</h4>
    <table><tr><th>Bairro</th><th>Cobertura</th><th>Passagens</th></tr>${tb}</table>
    <h4>Corredores comerciais</h4>
    <table><tr><th>Corredor</th><th>Passagens</th></tr>${cor}</table>
    <h4>Paradas recorrentes (≥10 min)</h4>
    <table><tr><th>Local</th><th>Tempo</th><th>Viatura</th></tr>${par}</table>
    <p class="rod">Cobertura por via/bairro, corredores e paradas — lógica do GIOP, integrada ao GMI-POS.</p>`;

  setTimeout(() => map.invalidateSize(), 60);
})();
