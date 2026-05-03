let todosLosHechizos = [];

window.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista");
  const buscador = document.getElementById("buscador");
  const btnAbrirForm = document.getElementById("btn_abrir_form");
  const formulario = document.getElementById("formulario");
  const formTitulo = document.getElementById("form_titulo");
  const formIndice = document.getElementById("form_indice");
  const formNombre = document.getElementById("form_nombre");
  const formDesc = document.getElementById("form_descripcion");
  const btnGuardar = document.getElementById("btn_guardar");
  const btnCancelar = document.getElementById("btn_cancelar");
  const formMensaje = document.getElementById("form_mensaje");

  const cargarHechizos = async () => {
    const memoria = sessionStorage.getItem("misHechizos");
    
    if (memoria) {
      todosLosHechizos = JSON.parse(memoria);
    } else {
      const respuesta = await fetch("https://hp-api.onrender.com/api/spells");
      todosLosHechizos = await respuesta.json();
      sessionStorage.setItem("misHechizos", JSON.stringify(todosLosHechizos));
    }
    
    mostrarHechizos(todosLosHechizos);
  };

  const mostrarHechizos = (hechizos) => {
    lista.innerHTML = "";

    if (!hechizos || hechizos.length === 0) {
      lista.innerHTML = '<p class="texto_carga">No se encontraron hechizos</p>';
      return;
    }

    hechizos.forEach((hechizo) => {
      const indiceActual = todosLosHechizos.indexOf(hechizo);
      const nombre = hechizo.name || "Sin nombre";
      const descripcion = hechizo.description || "Sin descripción";

      const tarjeta = document.createElement("div");
      tarjeta.classList.add("tarjeta");
      tarjeta.onclick = () => {
        location.href = "detail-hechizo.html?indice=" + indiceActual;
      };

      tarjeta.innerHTML =
        '<div class="tarjeta_cuerpo">' +
        '<p class="tarjeta_titulo">' +
        nombre +
        "</p>" +
        '<p class="tarjeta_dato">Efecto: <span>' +
        descripcion.substring(0, 10) +
        " ... ver más.</span></p>" +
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
    const filtrados = todosLosHechizos.filter(function (h) {
      return h.name.toLowerCase().includes(texto);
    });
    mostrarHechizos(filtrados);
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
    formIndice.value = formNombre.value = formDesc.value = "";
    formMensaje.textContent = "";
    formTitulo.textContent = "Nuevo hechizo";
  };

  btnGuardar.addEventListener("click", () => {
    if (!formNombre.value) {
      formMensaje.textContent = "El nombre es obligatorio";
      return;
    }

    const nuevoHechizo = {
      name: formNombre.value,
      description: formDesc.value,
    };
    const indice = formIndice.value;

    if (indice !== "") {
      todosLosHechizos[parseInt(indice)] = nuevoHechizo;
      formMensaje.textContent = "Hechizo actualizado";
    } else {
      todosLosHechizos.unshift(nuevoHechizo);
      formMensaje.textContent = "Hechizo añadido";
    }

    mostrarHechizos(todosLosHechizos);
    sessionStorage.setItem("misHechizos", JSON.stringify(todosLosHechizos));
    formulario.classList.add("oculto");
    limpiarFormulario();
  });

  const asignarBotones = () => {
    document.querySelectorAll(".btn_editar").forEach(function (btn) {
      btn.addEventListener("click", () => {
        const indice = parseInt(btn.dataset.indice);
        const hechizo = todosLosHechizos[indice];
        formIndice.value = indice;
        formNombre.value = hechizo.name || "";
        formDesc.value = hechizo.description || "";
        formTitulo.textContent = "Editar hechizo";
        formulario.classList.remove("oculto");
        formulario.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll(".btn_eliminar").forEach(function (btn) {
      btn.addEventListener("click", () => {
        if (!confirm("¿Eliminar este hechizo?")) return;
        todosLosHechizos.splice(parseInt(btn.dataset.indice), 1);
        mostrarHechizos(todosLosHechizos);
        sessionStorage.setItem("misHechizos", JSON.stringify(todosLosHechizos));
      });
    });
  };

  cargarHechizos();
});
