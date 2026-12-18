// ==========================================================
// CINE LUMIÈRE · LÓGICA DE CARTELERA Y COMPRA DE BOLETAS
// Incluye renderizado seguro con createElement/textContent,
// buscador en tiempo real, validación, registro sin duplicados,
// mensajes claros (mostrarMensaje) y persistencia en localStorage.
// ==========================================================

const CLAVE_STORAGE = "cine_lumiere_cartelera_v3";

const tarjetasBase = [
  {
    id: 1,
    titulo: "El horizonte de Kepler",
    texto: "Viernes 18 de diciembre · 9:15 p. m.",
    detalle: "Sala IMAX · Estreno · Ciencia ficción",
    disponibles: 38,
    destacado: true
  },
  {
    id: 2,
    titulo: "La casa del último piso",
    texto: "Viernes 18 de diciembre · 10:30 p. m.",
    detalle: "Sala 4 · Estreno · Terror",
    disponibles: 24,
    destacado: true
  },
  {
    id: 3,
    titulo: "Los guardianes del viento",
    texto: "Sábado 19 de diciembre · 3:00 p. m.",
    detalle: "Sala 1 · Estreno · Animación",
    disponibles: 62,
    destacado: true
  },
  {
    id: 4,
    titulo: "Manual para perder un tren",
    texto: "Sábado 19 de diciembre · 6:45 p. m.",
    detalle: "Sala 2 · Estreno · Comedia",
    disponibles: 45,
    destacado: true
  },
  {
    id: 5,
    titulo: "Código en la niebla",
    texto: "Domingo 20 de diciembre · 8:30 p. m.",
    detalle: "Sala 3 · Estreno · Suspenso",
    disponibles: 19,
    destacado: true
  },
  {
    id: 6,
    titulo: "La ruta del sur",
    texto: "Lunes 21 de diciembre · 5:15 p. m.",
    detalle: "Sala 4 · Estreno · Aventura",
    disponibles: 51,
    destacado: true
  }
];

function cargarTarjetas() {
  try {
    const guardado = window.localStorage.getItem(CLAVE_STORAGE);
    if (guardado) {
      const parseado = JSON.parse(guardado);
      if (Array.isArray(parseado) && parseado.length > 0) {
        return parseado;
      }
    }
  } catch (error) {
    // En entornos sin acceso a localStorage se usa la cartelera base.
  }
  return tarjetasBase.slice();
}

function guardarTarjetas(lista) {
  try {
    window.localStorage.setItem(CLAVE_STORAGE, JSON.stringify(lista));
  } catch (error) {
    // Ignorar si el almacenamiento local no está disponible.
  }
}

const tarjetas = cargarTarjetas();
const registros = [];

function contarTarjetas(lista) {
  return lista.length;
}

// ---------- Elementos del DOM ----------
const contenedor = document.getElementById("lista-tarjetas");
const mensajeTarjetas = document.getElementById("mensaje-tarjetas");
const buscador = document.getElementById("buscador");
const campoOpcion = document.getElementById("pelicula");
const formularioAgregar = document.getElementById("formulario-agregar");
const mensajeAgregar = document.getElementById("mensaje-agregar");
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

// ---------- Mensajes claros ----------
function mostrarMensaje(elemento, tipo, texto) {
  elemento.classList.remove("mensaje-ok", "mensaje-error");
  if (tipo === "ok") {
    elemento.classList.add("mensaje-ok");
  } else if (tipo === "error") {
    elemento.classList.add("mensaje-error");
  }
  elemento.textContent = texto;
}

// ---------- Pintar tarjetas ----------
function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.classList.add(clase);
  elemento.textContent = texto;
  return elemento;
}

function crearTarjeta(tarjeta) {
  const articulo = document.createElement("article");
  articulo.classList.add("tarjeta");
  if (tarjeta.destacado) {
    articulo.classList.add("tarjeta-destacada");
  }
  articulo.dataset.id = tarjeta.id;

  const cuerpo = document.createElement("div");
  cuerpo.style.display = "flex";
  cuerpo.style.flexDirection = "column";
  cuerpo.style.gap = "8px";

  if (tarjeta.destacado) {
    cuerpo.append(crearElemento("span", "tarjeta-etiqueta", "Estreno destacado"));
  }

  cuerpo.append(
    crearElemento("h3", "tarjeta-titulo", tarjeta.titulo),
    crearElemento("p", "tarjeta-texto", tarjeta.texto),
    crearElemento("p", "tarjeta-detalle", tarjeta.detalle),
    crearElemento("p", "tarjeta-disponibles", "Boletas disponibles: " + tarjeta.disponibles)
  );

  const boton = crearElemento("button", "tarjeta-boton", "Reservar");
  boton.type = "button";
  boton.append(crearElemento("span", "texto-oculto", " para " + tarjeta.titulo));

  articulo.append(cuerpo, boton);
  return articulo;
}

function pintarTarjetas(lista) {
  contenedor.textContent = "";
  for (const tarjeta of lista) {
    contenedor.append(crearTarjeta(tarjeta));
  }
}

function sincronizarSelectPeliculas() {
  const valorActual = campoOpcion.value;
  campoOpcion.textContent = "";

  const opcionInicial = document.createElement("option");
  opcionInicial.value = "";
  opcionInicial.textContent = "Elige una película";
  campoOpcion.append(opcionInicial);

  for (const tarjeta of tarjetas) {
    const opcion = document.createElement("option");
    opcion.value = tarjeta.titulo;
    opcion.textContent = tarjeta.titulo;
    campoOpcion.append(opcion);
  }

  if (valorActual) {
    campoOpcion.value = valorActual;
  }
}

// ---------- Carga inicial ----------
pintarTarjetas(tarjetas);
sincronizarSelectPeliculas();
mensajeTarjetas.textContent = `Hay ${contarTarjetas(tarjetas)} películas en cartelera.`;

// ---------- Buscador ----------
function filtrarTarjetas(texto) {
  const buscado = texto.toLowerCase();
  return tarjetas.filter(function (tarjeta) {
    return tarjeta.titulo.toLowerCase().includes(buscado);
  });
}

function alEscribirBusqueda(evento) {
  const encontradas = filtrarTarjetas(buscador.value);
  pintarTarjetas(encontradas);

  if (buscador.value === "") {
    mensajeTarjetas.textContent = `Hay ${contarTarjetas(tarjetas)} películas en cartelera.`;
  } else if (contarTarjetas(encontradas) === 0) {
    mensajeTarjetas.textContent = `Ninguna película coincide con «${buscador.value}». Prueba con otro título.`;
  } else {
    mensajeTarjetas.textContent = `Películas encontradas: ${contarTarjetas(encontradas)} de ${contarTarjetas(tarjetas)}.`;
  }
}


buscador.addEventListener("input", alEscribirBusqueda);

// ---------- Botones de las tarjetas ----------
function buscarTarjetaPorId(id) {
  const encontradas = tarjetas.filter(function (tarjeta) {
    return tarjeta.id === id;
  });
  return encontradas[0];
}

function alPulsarEnLista(evento) {
  const boton = evento.target.closest(".tarjeta-boton");
  if (boton === null) {
    return;
  }
  const id = Number(boton.closest(".tarjeta").dataset.id);
  const tarjeta = buscarTarjetaPorId(id);
  if (!tarjeta) {
    return;
  }
  campoOpcion.value = tarjeta.titulo;
  campoOpcion.focus();
}

contenedor.addEventListener("click", alPulsarEnLista);

// ---------- Formulario para agregar película ----------
function alAgregarTarjeta(evento) {
  evento.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const texto = document.getElementById("texto").value.trim();
  const detalle = document.getElementById("detalle").value.trim();
  const disponibles = Number(document.getElementById("disponibles").value);
  const destacado = document.getElementById("destacado").checked;

  if (titulo === "" || texto === "" || detalle === "") {
    mostrarMensaje(
      mensajeAgregar,
      "error",
      "No se agregó la película: completa título, horario y sala sin dejar campos vacíos."
    );
    return;
  }

  if (Number.isNaN(disponibles) || disponibles < 4 || disponibles > 200) {
    mostrarMensaje(
      mensajeAgregar,
      "error",
      "Cantidad de boletas inválida: escribe un número entre 4 y 200."
    );
    return;
  }

  const repetida = tarjetas.filter(function (tarjeta) {
    return tarjeta.titulo.toLowerCase() === titulo.toLowerCase();
  });

  if (repetida.length > 0) {
    mostrarMensaje(
      mensajeAgregar,
      "error",
      `Ya existe una función para «${titulo}». Usa otro título para agregarla.`
    );
    return;
  }

  const nueva = {
    id: tarjetas.length + 1,
    titulo: titulo,
    texto: texto,
    detalle: detalle,
    disponibles: disponibles,
    destacado: destacado
  };

  tarjetas.push(nueva);
  guardarTarjetas(tarjetas);
  sincronizarSelectPeliculas();
  buscador.value = "";
  pintarTarjetas(tarjetas);
  mensajeTarjetas.textContent = `Hay ${contarTarjetas(tarjetas)} películas en cartelera.`;
  mostrarMensaje(
    mensajeAgregar,
    "ok",
    `Se agregó «${nueva.titulo}» a la cartelera y se guardó en este navegador.`
  );
  formularioAgregar.reset();
  document.getElementById("disponibles").value = "30";
}

formularioAgregar.addEventListener("submit", alAgregarTarjeta);

// ---------- Formulario de compra de boletas ----------
function alEnviarFormulario(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim().toLowerCase();
  const opcion = campoOpcion.value;
  const boletas = Number(document.getElementById("boletas").value);

  if (nombre === "") {
    mostrarMensaje(
      mensaje,
      "error",
      "No se completó la compra: escribe tu nombre completo."
    );
    return;
  }

  if (correo === "" || !correo.includes("@")) {
    mostrarMensaje(
      mensaje,
      "error",
      "No se completó la compra: ingresa un correo electrónico válido."
    );
    return;
  }

  if (opcion === "") {
    mostrarMensaje(
      mensaje,
      "error",
      "No se completó la compra: selecciona una película de la lista."
    );
    return;
  }

  if (Number.isNaN(boletas) || boletas < 1 || boletas > 6) {
    mostrarMensaje(
      mensaje,
      "error",
      "Cantidad inválida: puedes comprar entre 1 y 6 boletas por reserva."
    );
    return;
  }

  const duplicado = registros.filter(function (registro) {
    return registro.correo === correo && registro.opcion === opcion;
  });

  if (duplicado.length > 0) {
    mostrarMensaje(
      mensaje,
      "error",
      `Ya existe una reserva con el correo ${correo} para «${opcion}». Elige otra función o usa otro correo.`
    );
    return;
  }

  registros.push({
    nombre: nombre,
    correo: correo,
    opcion: opcion,
    boletas: boletas
  });

  mostrarMensaje(
    mensaje,
    "ok",
    `Compra simulada con éxito: ${nombre} (${correo}) reservó ${boletas} boleta(s) para «${opcion}».`
  );
  formulario.reset();
  document.getElementById("boletas").value = "1";
}

formulario.addEventListener("submit", alEnviarFormulario);
