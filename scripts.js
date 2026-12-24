
// ======================================
// SOCIALIZE | SISTEMA PRINCIPAL
// ======================================

// Menú de navegación
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
  });

  document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
    });
  });
}

// ======================================
// REGISTRO DE MIEMBROS
// ======================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", event => {
    event.preventDefault();

    alert(
      "El sistema de registro de Socialize se encuentra en desarrollo."
    );

    registerForm.reset();
  });
}

// ======================================
// SISTEMA DE PUNTOS
// ======================================

// Próximamente:
// - Consulta de puntos.
// - Clasificación Top.
// - Progreso de miembros.
// - Historial de movimientos.

// ======================================
// ADMINISTRACIÓN
// ======================================

// Próximamente:
// - Gestión de puntos.
// - Consulta de miembros.
// - Registro de movimientos.
// - Permisos de administración.

// ======================================
// TOP DE MIEMBROS
// ======================================

const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTEQPxQudt91eP5to_FYQ_k33DEuow-mJLSe-4K1SK2eJG4bp3vK2IhSCZtbA2FBAVZ-taz6mZApUAC/pub?gid=0&single=true&output=csv";

async function cargarTop() {
  const contenedor = document.getElementById("topContainer");
  if (!contenedor) return;

  try {
    const respuesta = await fetch(SHEET_URL);
    if (!respuesta.ok) throw new Error("Error al cargar");

    const csv = await respuesta.text();
    const filas = csv.trim().split(/\r?\n/).slice(1);

    const miembros = filas.map(fila => {
      const columnas = fila.split(",");

      return {
        nombre: columnas[0]?.trim(),
        puntos: Number(columnas[1]) || 0,
        progreso: Math.min(100, Math.max(0, Number(columnas[2]) || 0))
      };
    }).filter(m => m.nombre);

    miembros.sort((a, b) => b.puntos - a.puntos);

    contenedor.innerHTML = "";

    if (!miembros.length) {
      contenedor.textContent = "Todavía no hay miembros registrados.";
      return;
    }

    miembros.forEach((miembro, indice) => {
      const tarjeta = document.createElement("div");
      tarjeta.className = "ranking-card";

      tarjeta.innerHTML = `
        <strong>#${indice + 1}</strong>
        <span>${miembro.nombre}</span>
        <span>${miembro.puntos} puntos</span>
        <div class="progress-info">
          <span>Progreso: ${miembro.progreso}%</span>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${miembro.progreso}%"></div>
          </div>
        </div>
      `;

      contenedor.appendChild(tarjeta);
    });

  } catch (error) {
    contenedor.textContent = "No se pudo cargar el Top.";
    console.error(error);
  }
}

cargarTop();

// ======================================
// HISTORIAL DE PUNTOS
// ======================================

const HISTORIAL_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTEQPxQudt91eP5to_FYQ_k33DEuow-mJLSe-4K1SK2eJG4bp3vK2IhSCZtbA2FBAVZ-taz6mZApUAC/pub?gid=1450202637&single=true&output=csv";
async function cargarHistorial() {
  const contenedor = document.getElementById("historialContainer");
  if (!contenedor) return;

  try {
    const respuesta = await fetch(HISTORIAL_URL);
    if (!respuesta.ok) throw new Error("Error al cargar");

    const csv = await respuesta.text();
    const filas = csv.trim().split(/\r?\n/).slice(1);

    contenedor.innerHTML = "";

    filas.forEach(fila => {
      const columnas = fila.split(",");

      const fecha = columnas[0]?.trim();
      const miembro = columnas[1]?.trim();
      const movimiento = columnas[2]?.trim();
      const puntos = columnas[3]?.trim();
      const responsable = columnas[4]?.trim();

      if (!miembro) return;

      const tarjeta = document.createElement("div");
      tarjeta.className = "ranking-card";

      const titulo = document.createElement("strong");
      titulo.textContent = miembro;

      const detalle = document.createElement("span");
      detalle.textContent = `${movimiento} | ${puntos} puntos`;

      const fechaTexto = document.createElement("small");
      fechaTexto.textContent = `Fecha: ${fecha} · Responsable: ${responsable}`;

      tarjeta.append(titulo, detalle, fechaTexto);
      contenedor.appendChild(tarjeta);
    });

    if (!contenedor.children.length) {
      contenedor.textContent = "Todavía no hay movimientos registrados.";
    }

  } catch (error) {
    contenedor.textContent = "No se pudo cargar el historial.";
    console.error(error);
  }
}

cargarHistorial();