const { width, height, imageUrl } = WORLD_DATA.mapConfig;
const bounds = [[0, 0], [height, width]];

// Inicializa o mapa sem distorção geográfica (CRS.Simple)
const map = L.map("map", {
  crs: L.CRS.Simple,
  minZoom: -1,
  maxZoom: 3,
  zoomSnap: 0.5
});

L.imageOverlay(imageUrl, bounds).addTo(map);
map.fitBounds(bounds);

// Mostra e copia coordenadas ao clicar no mapa (facilita muito adicionar novos locais!)
const coordDisplay = document.getElementById("coord-display");
map.on("click", (e) => {
  const y = Math.round(e.latlng.lat);
  const x = Math.round(e.latlng.lng);
  const text = `[${y}, ${x}]`;
  coordDisplay.textContent = text;
  navigator.clipboard?.writeText(text);
});

// Painel Lateral
const drawer = document.getElementById("info-drawer");
document.getElementById("close-drawer").onclick = () => drawer.classList.add("hidden");

function abrirPainel({ tag, titulo, meta, descricao }) {
  document.getElementById("drawer-tag").textContent = tag;
  document.getElementById("drawer-title").textContent = titulo;
  document.getElementById("drawer-meta").textContent = meta;
  document.getElementById("drawer-body").innerHTML = `<p>${descricao}</p>`;
  drawer.classList.remove("hidden");
}

// Camadas separadas por tipo para filtro no canto do mapa
const camadas = {
  "Regiões": L.layerGroup().addTo(map),
  "Fortalezas & Castelos": L.layerGroup().addTo(map),
  "Cidades & Vilarejos": L.layerGroup().addTo(map),
  "Outros": L.layerGroup().addTo(map)
};

// Desenha Regiões (Polígonos)
WORLD_DATA.regioes.forEach((reg) => {
  const poly = L.polygon(reg.poligono, {
    color: reg.cor,
    weight: 2,
    fillOpacity: 0.15
  }).addTo(camadas["Regiões"]);

  poly.on("click", (e) => {
    L.DomEvent.stopPropagation(e);
    abrirPainel({
      tag: "Região",
      titulo: reg.nome,
      meta: `Domínio: ${reg.casaDominante}`,
      descricao: reg.descricao
    });
  });
});

// Cria Marcadores
const marcadores = [];
WORLD_DATA.locais.forEach((loc) => {
  const icon = L.divIcon({
    className: "custom-pin",
    html: loc.icone || "📍",
    iconSize:,
    iconAnchor: [14, 14]
  });

  const marker = L.marker(loc.coords, { icon });
  marker.bindTooltip(loc.nome, { direction: "top", offset: [0, -10] });
  marker.on("click", (e) => {
    L.DomEvent.stopPropagation(e);
    abrirPainel({
      tag: loc.tipo,
      titulo: loc.nome,
      meta: `Região: ${loc.regiao} • Controle: ${loc.governante}`,
      descricao: loc.descricao
    });
  });

  let grupo = camadas["Outros"];
  if (["Fortaleza", "Castelo"].includes(loc.tipo)) grupo = camadas["Fortalezas & Castelos"];
  if (["Cidade", "Vilarejo"].includes(loc.tipo)) grupo = camadas["Cidades & Vilarejos"];

  marcadores.push({ marker, grupo, zoomMinimo: loc.zoomMinimo ?? 0, data: loc });
});

// Controle de visibilidade por nível de Zoom (Regiões -> Cidades -> Vilarejos)
function atualizarVisibilidadeZoom() {
  const zoomAtual = map.getZoom();
  marcadores.forEach(({ marker, grupo, zoomMinimo }) => {
    if (zoomAtual >= zoomMinimo) {
      if (!grupo.hasLayer(marker)) grupo.addLayer(marker);
    } else {
      if (grupo.hasLayer(marker)) grupo.removeLayer(marker);
    }
  });
}
map.on("zoomend", atualizarVisibilidadeZoom);
atualizarVisibilidadeZoom();

L.control.layers(null, camadas, { collapsed: false }).addTo(map);

// Navegação entre Mapa e Wiki
const tabs = document.querySelectorAll(".tab-btn");
const viewMapa = document.getElementById("view-mapa");
const viewWiki = document.getElementById("view-wiki");
let abaAtual = "mapa";

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    abaAtual = btn.dataset.view;

    if (abaAtual === "mapa") {
      viewWiki.classList.remove("active");
      viewMapa.classList.add("active");
      setTimeout(() => map.invalidateSize(), 100);
    } else {
      viewMapa.classList.remove("active");
      viewWiki.classList.add("active");
      renderizarWiki(abaAtual);
    }
  });
});

function irParaNoMapa(localId) {
  document.querySelector('[data-view="mapa"]').click();
  const alvo = WORLD_DATA.locais.find((l) => l.id === localId);
  if (alvo) {
    map.setView(alvo.coords, Math.max(alvo.zoomMinimo, 1));
    abrirPainel({
      tag: alvo.tipo,
      titulo: alvo.nome,
      meta: `Região: ${alvo.regiao} • Controle: ${alvo.governante}`,
      descricao: alvo.descricao
    });
    return;
  }
  const reg = WORLD_DATA.regioes.find((r) => r.id === localId);
  if (reg) {
    map.fitBounds(reg.poligono);
    abrirPainel({
      tag: "Região",
      titulo: reg.nome,
      meta: `Domínio: ${reg.casaDominante}`,
      descricao: reg.descricao
    });
  }
}

const searchInput = document.getElementById("wiki-search");
searchInput.addEventListener("input", () => renderizarWiki(abaAtual));

function renderizarWiki(tipo) {
  const titulos = {
    casas: "Casas Nobres & Linhagens",
    armas: "Armas Lendárias & Relíquias",
    magias: "Sistema de Magia & Artes Arcanas"
  };
  document.getElementById("wiki-title").textContent = titulos[tipo];
  const termo = searchInput.value.toLowerCase();
  const lista = WORLD_DATA[tipo] || [];
  const grid = document.getElementById("wiki-grid");

  grid.innerHTML = lista
    .filter((item) => JSON.stringify(item).toLowerCase().includes(termo))
    .map((item) => `
      <article class="card">
        <h3>${item.nome}</h3>
        <div class="sub">${item.lema || item.categoria || ""} ${item.sede ? "• Sede: " + item.sede : ""}</div>
        <p>${item.descricao}</p>
        ${item.localId ? `<button onclick="irParaNoMapa('${item.localId}')">Ver no Mapa</button>` : ""}
      </article>
    `)
    .join("");
}
