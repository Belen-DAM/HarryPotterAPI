const traducir = (texto) => {
  if (!texto) return "Desconocido";
  const traducciones = {
    male: "Masculino",
    female: "Femenino",
    human: "Humano",
    "half-human": "Medio humano",
    "half-giant": "Medio gigante",
    werewolf: "Hombre lobo",
    ghost: "Fantasma",
    poltergeist: "Poltergeist",
    cat: "Gato",
    owl: "Búho",
    acromantula: "Acromántula",
    "part-human": "Parte humano",
    holly: "Acebo",
    vine: "Vid",
    willow: "Sauce",
    yew: "Tejo",
    elder: "Saúco",
    oak: "Roble",
    cherry: "Cerezo",
    walnut: "Nogal",
    ash: "Fresno",
    hawthorn: "Espino",
    fir: "Abeto",
    mahogany: "Caoba",
    blackthorn: "Espino negro",
    chestnut: "Castaño",
    laurel: "Laurel",
    hazel: "Avellano",
    pine: "Pino",
    "phoenix feather": "Pluma de fénix",
    "dragon heartstring": "Cuerda de corazón de dragón",
    "unicorn tail hair": "Pelo de cola de unicornio",
    "unicorn hair": "Pelo de unicornio",
    "thestral tail hair": "Pelo de cola de Thestral",
    stag: "Ciervo",
    doe: "Corza",
    otter: "Nutria",
    terrier: "Terrier",
    hare: "Liebre",
    horse: "Caballo",
    phoenix: "Fénix",
    fox: "Zorro",
    goat: "Cabra",
    wolf: "Lobo",
    boar: "Jabalí",
    weasel: "Comadreja",
    "jack russell terrier": "Jack Russell Terrier",
    "non-corporeal": "Sin forma corpórea",
    lynx: "Lince",
    mare: "Yegua",
  };
  return traducciones[texto.toLowerCase()] || texto;
};

window.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(document.location.search);
  const indice = params.get("indice");
  const detalle = document.getElementById("detalle");

  if (indice === null) {
    detalle.innerHTML =
      '<p class="texto_carga">No se indicó ningún personaje.</p>';
    return;
  }

  let personajes = [];
    const memoria = sessionStorage.getItem("misPersonajes");

    if (memoria) {
        personajes = JSON.parse(memoria);
    } else {
        const respuesta = await fetch('https://hp-api.onrender.com/api/characters');
        personajes = await respuesta.json();
    }
  
  const personaje = personajes[parseInt(indice)];  

  if (!personaje) {
    detalle.innerHTML = '<p class="texto_carga">Personaje no encontrado.</p>';
    return;
  }

  const nombre = personaje.name || "Desconocido";
  const casa = personaje.house || "";
  const actor = personaje.actor || "Desconocido";
  const imagen = personaje.image || "";
  const especie = traducir(personaje.species);
  const genero = traducir(personaje.gender);
  const nacimiento = personaje.yearOfBirth
    ? personaje.yearOfBirth
    : "Desconocido";
  const patronus = traducir(personaje.patronus);
  const mago = personaje.wizard ? "Sí" : "No";
  const estudiante = personaje.hogwartsStudent ? "Sí" : "No";

  const imagenHTML = imagen
    ? '<img src="' + imagen + '" alt="' + nombre + '" />'
    : '<div class="ficha_emoji">🧙</div>';

  detalle.innerHTML =
    '<div class="ficha">' +
    '<div class="ficha_imagen">' +
    imagenHTML +
    "</div>" +
    '<div class="ficha_info">' +
    '<span class="ficha_etiqueta">' +
    (casa || "Sin casa") +
    "</span>" +
    '<h1 class="ficha_nombre">' +
    nombre +
    "</h1>" +
    '<hr class="ficha_linea" />' +
    '<div class="ficha_datos">' +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Actor o actriz</span><span class="ficha_campo_valor">' +
    actor +
    "</span></div>" +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Especie</span><span class="ficha_campo_valor">' +
    especie +
    "</span></div>" +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Género</span><span class="ficha_campo_valor">' +
    genero +
    "</span></div>" +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Año de nacimiento</span><span class="ficha_campo_valor">' +
    nacimiento +
    "</span></div>" +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Patronus</span><span class="ficha_campo_valor">' +
    patronus +
    "</span></div>" +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Es mago</span><span class="ficha_campo_valor">' +
    mago +
    "</span></div>" +
    '<div class="ficha_campo"><span class="ficha_campo_etiqueta">Estudiante de Hogwarts</span><span class="ficha_campo_valor">' +
    estudiante +
    "</span></div>" +
    "</div>" +
    '<span class="ficha_badge">' +
    (casa || "Sin casa") +
    "</span>" +
    "</div>" +
    "</div>";

  const extraSeccion = document.getElementById("extra_seccion");
  const extraTitulo = document.getElementById("extra_titulo");
  const extraLista = document.getElementById("extra_lista");

  if (casa) {
    const mismaCasa = personajes.filter(function (p) {
      return p.house === casa && p.name !== nombre;
    });

    const cuatro = mismaCasa.slice(0, 4);

    if (cuatro.length > 0) {
      extraTitulo.textContent = "🏰 Otros personajes de " + casa;
      extraSeccion.style.display = "block";

      cuatro.forEach(function (p) {
        const indiceReal = personajes.findIndex(function (x) {
          return x.name === p.name;
        });
        const carta = document.createElement("div");
        carta.classList.add("extra_carta");
        carta.style.cursor = "pointer";
        carta.onclick = () => {
          location.href = "detail-personaje.html?indice=" + indiceReal;
        };
        carta.innerHTML =
          '<p class="extra_carta_titulo">' +
          p.name +
          "</p>" +
          '<p class="extra_carta_tipo">' +
          p.house +
          "</p>" +
          '<p class="extra_carta_texto">Actor: ' +
          (p.actor || "Desconocido") +
          "</p>";
        extraLista.appendChild(carta);
      });
    }
  } else {
    const sinCasa = personajes.filter(function (p) {
      return !p.house && p.name !== nombre;
    });

    sinCasa.sort(() => Math.random() - 0.5);

    const cuatro = sinCasa.slice(0, 4);

    if (cuatro.length > 0) {
      extraTitulo.textContent = "🧙 Otros personajes sin casa";
      extraSeccion.style.display = "block";

      cuatro.forEach(function (p) {
        const indiceReal = personajes.findIndex(function (x) {
          return x.name === p.name;
        });

        const carta = document.createElement("div");
        carta.classList.add("extra_carta");
        carta.style.cursor = "pointer";
        
        carta.onclick = () => {
          location.href = "detail-personaje.html?indice=" + indiceReal;
        };
       
        carta.innerHTML =
          '<p class="extra_carta_titulo">' +
          p.name +
          "</p>" +
          '<p class="extra_carta_tipo">Sin casa</p>' +
          '<p class="extra_carta_texto">Actor: ' +
          (p.actor || "Desconocido") +
          "</p>";
        
          extraLista.appendChild(carta);
      });
    }
  }
});
