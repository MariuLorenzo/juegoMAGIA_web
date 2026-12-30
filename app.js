let numero;
let intentos;
let soundEnabled = true;

const elIntento = document.getElementById("intento");
const laRespuesta = document.getElementById("respuesta");
const elTxtNum = document.getElementById("txtNum");
const btnAdivinar = document.getElementById("btnAdivinar");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnSound = document.getElementById("btnSound");

const modalOverlay = document.getElementById("modalOverlay");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalBadge = document.getElementById("modalBadge");
const btnCerrarModal = document.getElementById("btnCerrarModal");
const btnJugarOtraVez = document.getElementById("btnJugarOtraVez");

let audioCtx;
function playTone(freq, duration, type = "sine", delay = 0) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration);
  } catch (e) {}
}

function playWinSound() {
  playTone(523.25, 0.25, "triangle", 0);
  playTone(659.25, 0.25, "triangle", 0.12);
  playTone(783.99, 0.35, "triangle", 0.24);
  playTone(1046.5, 0.5, "sine", 0.38);
}

btnSound.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  btnSound.textContent = soundEnabled ? "🔊" : "🔇";
});

function reiniciarJuego() {
  numero = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  elIntento.textContent = intentos;
  laRespuesta.textContent = "";
  laRespuesta.classList.remove("error");
  elTxtNum.value = "";
  btnAdivinar.disabled = false;
  elTxtNum.disabled = false;
  btnReiniciar.style.display = "none";
  modalOverlay.classList.remove("active");
  elTxtNum.focus();
}

// Frases exactas de Form1.cs
function obtenerMensajePorIntentos(intentos) {
  switch (true) {
    case intentos === 1:
      return "¡Increíble!\n Adivinaste en el primer intento!!\n ¡Eres VIDENTE NATURAL!";
    case intentos === 2 || intentos === 3:
      return "¡Excelente!\n Adivinaste en pocos intentos!\n ¡Sigue activando tu PODER VIDENTE!";
    case intentos >= 4 && intentos <= 10:
      return "¡Bien hecho!\n Adivinaste después de algunos intentos.\n Practica más tu Magia y tu Poder Vidente...";
    default:
      return "¡Lo lograste! Finalmente encontraste el número,\n aunque tomó varios intentos...\n sigue practicando, tienes magia...";
  }
}

function mostrarError(texto) {
  laRespuesta.textContent = texto;
  laRespuesta.classList.add("error");
  playTone(220, 0.18, "sawtooth");
  elTxtNum.focus();
}

function adivinar() {
  const valor = elTxtNum.value.trim();
  const num = Number.parseInt(valor, 10);

  if (valor === "" || Number.isNaN(num)) {
    mostrarError("Por favor, ingresa un número válido.");
    return;
  }

  if (num < 1 || num > 100) {
    mostrarError("Por favor, ingresa un número entre 1 y 100.");
    elTxtNum.value = "";
    return;
  }

  laRespuesta.classList.remove("error");
  intentos++;
  elIntento.textContent = intentos;

  if (num < numero) {
    laRespuesta.textContent = "Estoy pensando en\n un número mayor...";
    playTone(340, 0.14, "sine");
    elTxtNum.value = "";
    elTxtNum.focus();
  } else if (num > numero) {
    laRespuesta.textContent = "Estoy pensando en\n un número menor...";
    playTone(290, 0.14, "sine");
    elTxtNum.value = "";
    elTxtNum.focus();
  } else {
    playWinSound();
    btnAdivinar.disabled = true;
    elTxtNum.disabled = true;
    btnReiniciar.style.display = "block";

    modalSubtitle.textContent = `¡Acertaste!\n Adivinaste en ${intentos} intentos.`;
    modalBadge.textContent = obtenerMensajePorIntentos(intentos);
    modalOverlay.classList.add("active");
  }
}

btnAdivinar.addEventListener("click", adivinar);

elTxtNum.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !btnAdivinar.disabled) {
    adivinar();
  }
});

elTxtNum.addEventListener("input", () => {
  laRespuesta.textContent = "";
  laRespuesta.classList.remove("error");
});

btnReiniciar.addEventListener("click", reiniciarJuego);
btnJugarOtraVez.addEventListener("click", reiniciarJuego);
btnCerrarModal.addEventListener("click", () => {
  modalOverlay.classList.remove("active");
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("active");
  }
});

reiniciarJuego();
