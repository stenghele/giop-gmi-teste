/* SIGOP — dados FICTÍCIOS de amostra (protótipo de teste).
   Nada aqui é dado operacional real: viaturas, trajetos, placas, paradas e
   coberturas são gerados por um algoritmo determinístico só para demonstrar
   a solução unificada. Os nomes de bairro são lugares públicos de Itajaí,
   mas a geometria e os números são inventados. */
(function () {
  const CENTRO = [-26.9078, -48.6619];

  // Gerador pseudoaleatório determinístico (mulberry32) — mesma "amostra" sempre.
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Caminhada aleatória (trajeto) a partir de um ponto, N passos, passo em graus.
  function trajeto(seed, origem, n, passo) {
    const r = rng(seed), pts = [];
    let lat = origem[0], lon = origem[1];
    const t0 = Date.now() - n * 90000; // ~90s por ponto
    let ang = r() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      ang += (r() - 0.5) * 1.2;
      lat += Math.cos(ang) * passo * (0.5 + r());
      lon += Math.sin(ang) * passo * (0.5 + r());
      pts.push([+lat.toFixed(5), +lon.toFixed(5), t0 + i * 90000]);
    }
    return pts;
  }

  // Sub-centros aproximados de cada setor/bairro (fictícios, perto de Itajaí).
  const SET = {
    centro:     [-26.9085, -48.6620],
    saovicente: [-26.9230, -48.6770],
    cordeiros:  [-26.9360, -48.6520],
    fazenda:    [-26.8980, -48.6700],
    praias:     [-26.9450, -48.6300]
  };

  // Polígono retangular simples em torno de um centro (geometria fictícia).
  function quad(c, dLat, dLon) {
    return [
      [c[0] - dLat, c[1] - dLon], [c[0] - dLat, c[1] + dLon],
      [c[0] + dLat, c[1] + dLon], [c[0] + dLat, c[1] - dLon]
    ];
  }

  const BAIRROS = [
    { nome: "Centro",      poly: quad(SET.centro, 0.012, 0.010), passagens: 48, cobertura: 0.86 },
    { nome: "São Vicente", poly: quad(SET.saovicente, 0.013, 0.011), passagens: 31, cobertura: 0.62 },
    { nome: "Cordeiros",   poly: quad(SET.cordeiros, 0.014, 0.012), passagens: 22, cobertura: 0.45 },
    { nome: "Fazenda",     poly: quad(SET.fazenda, 0.010, 0.009), passagens: 12, cobertura: 0.28 },
    { nome: "Praias",      poly: quad(SET.praias, 0.011, 0.013), passagens: 6,  cobertura: 0.17 }
  ];

  const JST = {
    J1: ["Disponível", "#1fa463"], J2: ["Missão específica", "#3b82f6"],
    J4: ["Alimentação", "#f97316"], J8: ["Necessidades fisiológicas", "#a855f7"],
    J12: ["Descanso", "#84cc16"]
  };

  const VIATURAS = [
    { id: "VTR 01", guarnicao: "Rádio Patrulha", setor: "Centro",      j: "J1",  seed: 101, origem: SET.centro,     km: 18.4 },
    { id: "VTR 02", guarnicao: "Reforçada",      setor: "São Vicente", j: "J2",  seed: 202, origem: SET.saovicente, km: 23.5 },
    { id: "VTR 03", guarnicao: "Rádio Patrulha", setor: "Cordeiros",   j: "J4",  seed: 303, origem: SET.cordeiros,  km: 15.1 },
    { id: "VTR 04", guarnicao: "Guarda Ambiental", setor: "Fazenda",   j: "J1",  seed: 404, origem: SET.fazenda,    km: 9.8 },
    { id: "VTR 05", guarnicao: "Escola Guardada", setor: "Praias",     j: "J12", seed: 505, origem: SET.praias,     km: 12.0 }
  ].map(v => {
    const tr = trajeto(v.seed, v.origem, 24, 0.0016);
    const ultimo = tr[tr.length - 1];
    return { ...v, trajeto: tr, pos: [ultimo[0], ultimo[1]], inicio: Date.now() - 2 * 3600000 };
  });

  // Pontos de observação do dia (fictícios).
  const POS = [
    { id: "C1", nome: "Praça central",        setor: "Centro",      lat: -26.9079, lon: -48.6625, realizado: true },
    { id: "C2", nome: "Calçadão",             setor: "Centro",      lat: -26.9100, lon: -48.6610, realizado: true },
    { id: "C3", nome: "Terminal urbano",      setor: "Centro",      lat: -26.9065, lon: -48.6640, realizado: false },
    { id: "V1", nome: "UBS São Vicente",      setor: "São Vicente", lat: -26.9225, lon: -48.6760, realizado: true },
    { id: "V2", nome: "Escola municipal",     setor: "São Vicente", lat: -26.9245, lon: -48.6785, realizado: false },
    { id: "D1", nome: "UPA Cordeiros",        setor: "Cordeiros",   lat: -26.9355, lon: -48.6515, realizado: true },
    { id: "D2", nome: "Praça do bairro",      setor: "Cordeiros",   lat: -26.9375, lon: -48.6535, realizado: false },
    { id: "F1", nome: "Mercado da Fazenda",   setor: "Fazenda",     lat: -26.8985, lon: -48.6705, realizado: false }
  ];

  // Corredores comerciais com contagem de passagens (previstas x realizadas).
  const CORREDORES = [
    { nome: "Av. Comercial Centro", linha: trajeto(11, SET.centro, 8, 0.0020), previstas: 6, passagens: 5 },
    { nome: "Via de comércio S.V.", linha: trajeto(22, SET.saovicente, 8, 0.0020), previstas: 6, passagens: 3 },
    { nome: "Corredor Cordeiros",   linha: trajeto(33, SET.cordeiros, 8, 0.0020), previstas: 6, passagens: 2 }
  ];

  // Paradas recorrentes (>=10 min) — a solução só conta paradas de 10 min ou mais.
  const PARADAS = [
    { local: "Base comunitária",   lat: -26.9120, lon: -48.6600, minutos: 42, viatura: "VTR 01", obrigatoria: true },
    { local: "Posto (apoio)",      lat: -26.9300, lon: -48.6740, minutos: 23, viatura: "VTR 02", obrigatoria: false },
    { local: "Oficina credenciada", lat: -26.9360, lon: -48.6560, minutos: 61, viatura: "VTR 03", obrigatoria: false },
    { local: "Terminal (madrugada)", lat: -26.9070, lon: -48.6650, minutos: 35, viatura: "VTR 05", obrigatoria: false }
  ];

  window.SIGOP_DADOS = { CENTRO, JST, BAIRROS, VIATURAS, POS, CORREDORES, PARADAS };
})();
