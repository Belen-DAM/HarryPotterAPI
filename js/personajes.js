let todosLosPersonajes = [];

window.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista");
  const buscador = document.getElementById("buscador");
  const btnAbrirForm = document.getElementById("btn_abrir_form");
  const formulario = document.getElementById("formulario");
  const formTitulo = document.getElementById("form_titulo");
  const formIndice = document.getElementById("form_indice");
  const formNombre = document.getElementById("form_nombre");
  const formCasa = document.getElementById("form_casa");
  const formActor = document.getElementById("form_actor");
  const formImagen = document.getElementById("form_imagen");
  const btnGuardar = document.getElementById("btn_guardar");
  const btnCancelar = document.getElementById("btn_cancelar");
  const formMensaje = document.getElementById("form_mensaje");

  const cargarPersonajes = async () => {
    const memoria = sessionStorage.getItem("misPersonajes");
    
    if (memoria) {
      todosLosPersonajes = JSON.parse(memoria);
    } else {
      const respuesta = await fetch("https://hp-api.onrender.com/api/characters");
      todosLosPersonajes = await respuesta.json();
      sessionStorage.setItem("misPersonajes", JSON.stringify(todosLosPersonajes));
    }

    mostrarPersonajes(todosLosPersonajes);
  };


  const mostrarPersonajes = (personajes) => {
    lista.innerHTML = "";

    if (personajes.length === 0) {
      lista.innerHTML =
        '<p class="texto_carga">No se encontraron personajes</p>';
      return;
    }

    personajes.forEach((personaje) => {
      const indiceActual = todosLosPersonajes.indexOf(personaje);
      const nombre = personaje.name || "Desconocido";
      const casa = personaje.house || "";
      const actor = personaje.actor || "Desconocido";
      const imagen = personaje.image || "";
      const especie = personaje.species || "Desconocida";
      const año = personaje.yearOfBirth || "Desconocido";

      const imagenHTML = imagen
        ? '<img src="' + imagen + '" alt="' + nombre + '" />'
        : '<span class="tarjeta_emoji">🧙</span>';

      const tarjeta = document.createElement("div");
      tarjeta.classList.add("tarjeta");

      tarjeta.onclick = () => {
        location.href = "detail-personaje.html?indice=" + indiceActual;
      };

      tarjeta.innerHTML =
        '<div class="tarjeta_imagen">' +
        imagenHTML +
        "</div>" +
        '<div class="tarjeta_cuerpo">' +
        '<span class="tarjeta_etiqueta ' +
        (casa ? "casa-" + casa : "") +
        '">' +
        (casa || "Sin casa") +
        "</span>" +
        '<p class="tarjeta_titulo">' +
        nombre +
        "</p>" +
        '<p class="tarjeta_dato">Actor: <span>' +
        actor +
        "</span></p>" +
        '<p class="tarjeta_dato">Nacimiento: <span>' +
        año +
        "</span></p>" +
        '<div class="tarjeta_botones">' +
        '<button class="btn_editar" data-indice="' +
        indiceActual +
        '" onclick="event.stopPropagation()">Editar</button>' +
        '<button class="btn_eliminar" data-indice="' +
        indiceActual +
        '" onclick="event.stopPropagation()">Eliminar</button>' +
        "</div>" +
        "</div>";

      lista.appendChild(tarjeta);
    });

    asignarBotones();
  };

  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();
    const filtrados = todosLosPersonajes.filter(function (p) {
      return p.name.toLowerCase().includes(texto);
    });
    mostrarPersonajes(filtrados);
  });

  btnAbrirForm.addEventListener("click", () => {
    formulario.classList.toggle("oculto");
    limpiarFormulario();
  });

  btnCancelar.addEventListener("click", () => {
    formulario.classList.add("oculto");
    limpiarFormulario();
  });

  const limpiarFormulario = () => {
    formIndice.value = "";
    formNombre.value = "";
    formCasa.value = "";
    formActor.value = "";
    formImagen.value = "";
    formMensaje.textContent = "";
    formTitulo.textContent = "Nuevo personaje";
  };

  btnGuardar.addEventListener("click", () => {
    if (!formNombre.value) {
      formMensaje.textContent = "El nombre es obligatorio";
      return;
    }

    const nuevoPersonaje = {
      name: formNombre.value,
      house: formCasa.value,
      actor: formActor.value,
      image: formImagen.value,
      species: "",
      yearOfBirth: null,
    };

    const indice = formIndice.value;

    if (indice !== "") {
      todosLosPersonajes[parseInt(indice)] = nuevoPersonaje;
      formMensaje.textContent = "Personaje actualizado";
    } else {
      todosLosPersonajes.unshift(nuevoPersonaje);
      formMensaje.textContent = "Personaje añadido";
    }

    mostrarPersonajes(todosLosPersonajes);
    sessionStorage.setItem("misPersonajes", JSON.stringify(todosLosPersonajes));
  
    formulario.classList.add("oculto");
    limpiarFormulario();
  });

  const asignarBotones = () => {
    document.querySelectorAll(".btn_editar").forEach(function (btn) {
      btn.addEventListener("click", () => {
        const indice = parseInt(btn.dataset.indice);
        const personaje = todosLosPersonajes[indice];

        formIndice.value = indice;
        formNombre.value = personaje.name || "";
        formCasa.value = personaje.house || "";
        formActor.value = personaje.actor || "";
        formImagen.value = personaje.image || "";
        formTitulo.textContent = "Editar personaje";

        formulario.classList.remove("oculto");
        formulario.scrollIntoView({ behavior: "smooth" });

        sessionStorage.setItem("misPersonajes", JSON.stringify(todosLosPersonajes));
      });
    });

    document.querySelectorAll(".btn_eliminar").forEach(function (btn) {
      btn.addEventListener("click", () => {
        if (!confirm("¿Estas seguro de que quieres eliminar a este personaje?"))
          return;
        todosLosPersonajes.splice(parseInt(btn.dataset.indice), 1);
        mostrarPersonajes(todosLosPersonajes);
        sessionStorage.setItem("misPersonajes", JSON.stringify(todosLosPersonajes));
      });
    });
  };

  cargarPersonajes();
});
