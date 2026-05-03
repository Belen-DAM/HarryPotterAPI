window.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(document.location.search);
  const indice = params.get("indice");
  const detalle = document.getElementById("detalle");

  if (indice === null) {
    detalle.innerHTML =
      '<p class="texto_carga">No se indicó ningún hechizo.</p>';
    return;
  }

  let hechizos = [];
  const memoria = sessionStorage.getItem("misHechizos");

  if (memoria) {
    hechizos = JSON.parse(memoria);
  } else {
    const respuesta = await fetch("https://hp-api.onrender.com/api/spells");
    hechizos = await respuesta.json();
  }

  const hechizo = hechizos[parseInt(indice)];

  if (!hechizo) {
    detalle.innerHTML = '<p class="texto_carga">Hechizo no encontrado.</p>';
    return;
  }

  const nombre = hechizo.name || "Sin nombre";
  const descripcion = hechizo.description || "Sin descripción";

  detalle.innerHTML =
    '<div class="ficha">' +
    '<div class="ficha_imagen"><div class="ficha_emoji">✨</div></div>' +
    '<div class="ficha_info">' +
    '<h1 class="ficha_nombre">' +
    nombre +
    "</h1>" +
    '<hr class="ficha_linea" />' +
    '<div class="ficha_datos">' +
    '<div class="ficha_campo campo_ancho"><span class="ficha_campo_etiqueta">Descripción completa</span><span class="ficha_campo_valor">' +
    descripcion +
    "</span></div>" +
    "</div>" +
    '<span class="ficha_badge">Hechizo</span>' +
    "</div>" +
    "</div>";

  const extraSeccion = document.getElementById("extra_seccion");
  const extraLista = document.getElementById("extra_lista");

  extraSeccion.style.display = "block";

  const otrosHechizos = hechizos.filter(function (h, i) {
    return i !== parseInt(indice);
  });

  otrosHechizos.sort(() => Math.random() - 0.5);

  otrosHechizos.slice(0, 4).forEach(function (h) {
    const indiceReal = hechizos.findIndex(function (x) {
      return x.name === h.name;
    });
    const carta = document.createElement("div");
    carta.classList.add("extra_carta");
    carta.style.cursor = "pointer";
    carta.onclick = () => {
      location.href = "detail-hechizo.html?indice=" + indiceReal;
    };
    carta.innerHTML =
      '<p class="extra_carta_titulo">' +
      h.name +
      "</p>" +
      '<p class="extra_carta_texto">' +
      (h.description
        ? h.description.substring(0, 15) + " ... ver más."
        : "Sin descripción") +
      "</p>";
    extraLista.appendChild(carta);
  });
});
