/* ==========================================================================
   VARIABLES / SELECCIÓN DE ELEMENTOS
   ========================================================================== */
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const catalog = document.getElementById("catalog");
const movieCards = document.querySelectorAll(".movie-card");
const noResults = document.getElementById("noResults");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const movieTitleModal = document.getElementById("movieTitle");
const confirmBtn = document.querySelector(".confirm-btn");

const seatsContainer = document.querySelector(".seats");
const movieDay = document.getElementById("movieDay");
const movieTime = document.getElementById("movieTime");
const comboSelect = document.getElementById("combo");

/* ==========================================================================
   MODO OSCURO / CLARO
   ========================================================================== */
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  
  // Cambia el emoji del botón según el modo activo
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});

/* ==========================================================================
   BUSCADOR EN TIEMPO REAL
   ========================================================================== */
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase().trim();
  let matches = 0;

  movieCards.forEach(card => {
    const title = card.querySelector("h2").textContent.toLowerCase();
    
    if (title.includes(searchTerm)) {
      card.style.display = ""; // Muestra la tarjeta
      matches++;
    } else {
      card.style.display = "none"; // Oculta la tarjeta
    }
  });

  // Muestra o deshace el mensaje de "No resultados"
  if (matches === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
  }
});

/* ==========================================================================
   CONTROL DEL MODAL (ABRIR Y CERRAR)
   ========================================================================== */

// Abrir Modal al presionar "Comprar Boletos"
movieCards.forEach(card => {
  const buyBtn = card.querySelector(".buy-btn");
  const movieTitle = card.querySelector("h2").textContent;

  buyBtn.addEventListener("click", () => {
    // Setea el título de la película dinámicamente en el encabezado del modal
    movieTitleModal.textContent = `Boletos para: ${movieTitle}`;
    modal.classList.remove("hidden");
  });
});

// Cerrar Modal con la 'X'
closeModal.addEventListener("click", () => {
  resetForm();
  modal.classList.add("hidden");
});

// Cerrar Modal haciendo click afuera del recuadro blanco/oscuro
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    resetForm();
    modal.classList.add("hidden");
  }
});

/* ==========================================================================
   SELECCIÓN DE SILLAS
   ========================================================================== */
seatsContainer.addEventListener("click", (e) => {
  // Asegura que el click sea en una silla y que NO esté ocupada
  if (e.target.classList.contains("seat") && !e.target.classList.contains("occupied")) {
    e.target.classList.toggle("selected");
  }
});

/* ==========================================================================
   CONFIRMACIÓN DE COMPRA (VALIDACIONES Y ACCIÓN)
   ========================================================================== */
confirmBtn.addEventListener("click", () => {
  const selectedSeats = document.querySelectorAll(".seat.selected");
  const dayValue = movieDay.value;
  const timeValue = movieTime.value;
  const comboValue = comboSelect.value;

  // 1. Validación: Sillas seleccionadas
  if (selectedSeats.length === 0) {
    alert("❌ Por favor, selecciona al menos una silla.");
    return;
  }

  // 2. Validación: Día seleccionado
  if (dayValue === "") {
    alert("❌ Por favor, selecciona el día de la función.");
    return;
  }

  // 3. Validación: Horario seleccionado
  if (timeValue === "") {
    alert("❌ Por favor, selecciona el horario de la función.");
    return;
  }

  // Alerta Final con el resumen completo de la reserva estética
  alert(
    `✅ ¡Compra realizada con éxito!\n\n` +
    `🎬 Película: ${movieTitleModal.textContent.replace("Boletos para: ", "")}\n` +
    `📅 Día: ${dayValue}\n` +
    `🕒 Hora: ${timeValue}\n` +
    `🎟️ Sillas reservadas: ${selectedSeats.length}\n` +
    `🍿 Combo de comida: ${comboValue || "Ninguno seleccionado"}\n\n` +
    `¡Disfruta la función en CineYopal!`
  );

  // Reiniciar todo y cerrar la ventana
  resetForm();
  modal.classList.add("hidden");
});

/* ==========================================================================
   FUNCIÓN AUXILIAR: LIMPIAR EL FORMULARIO
   ========================================================================== */
function resetForm() {
  // Limpia los selectores a su estado inicial
  movieDay.value = "";
  movieTime.value = "";
  comboSelect.value = "";

  // Desmarca las sillas que el usuario había seleccionado
  const selectedSeats = document.querySelectorAll(".seat.selected");
  selectedSeats.forEach(seat => seat.classList.remove("selected"));
}