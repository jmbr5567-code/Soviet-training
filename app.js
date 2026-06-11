/* ==========================================================
   Bloque Sovietico - logica de la app
   ========================================================== */

const STORAGE_KEY = "bloque-sovietico-v1";

const state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { completed: [], currentDay: 1, evaluations: {} };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getCurrentDay() {
  // Primer dia no completado, max 14
  for (let d = 1; d <= 14; d++) {
    if (!state.completed.includes(d)) return d;
  }
  return 14;
}

// ============== TABS ==============
const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const name = tab.dataset.tab;
    tabs.forEach(t => t.classList.toggle("active", t === tab));
    views.forEach(v => v.classList.toggle("hidden", v.dataset.view !== name));
    window.scrollTo({ top: 0, behavior: "instant" });
  });
});

// ============== HOY ==============
function renderHero() {
  const day = getCurrentDay();
  state.currentDay = day;
  const info = CALENDAR[day - 1];
  document.getElementById("heroDay").textContent = `Dia ${day} de 14`;
  document.getElementById("heroWeek").textContent =
    info.week === 1 ? "Semana 1 - Acumulacion" : "Semana 2 - Intensificacion + descarga";

  if (info.session === "REST") {
    document.getElementById("heroSession").textContent = "Descanso total";
    document.getElementById("heroSub").textContent =
      info.day === 14
        ? "Fin del bloque - llegas en pico de forma"
        : "Hoy se gana descansando. Sin sueño no hay supercompensacion.";
    document.getElementById("startBtn").style.display = "none";
  } else {
    const sess = SESSIONS[info.session];
    document.getElementById("heroSession").textContent = `Sesion ${info.session}`;
    document.getElementById("heroSub").textContent = `${sess.title} - ${info.minutes} min`;
    document.getElementById("startBtn").style.display = "block";
    document.getElementById("startBtn").onclick = () => openSession(info.session);
  }
}

function renderProgress() {
  const done = state.completed.length;
  const pct = (done / 14) * 100;
  document.getElementById("progressFill").style.width = pct + "%";
  document.getElementById("progressText").textContent = `${done} de 14 dias`;

  const grid = document.getElementById("dayGrid");
  grid.innerHTML = "";
  const current = state.currentDay;
  CALENDAR.forEach(info => {
    const cell = document.createElement("div");
    cell.className = "day-cell";
    if (state.completed.includes(info.day)) cell.classList.add("done");
    if (info.day === current) cell.classList.add("today");
    if (info.session === "REST") cell.classList.add("rest");
    cell.innerHTML = `
      <div class="dc-num">${info.day}</div>
      <div class="dc-tag">${info.session === "REST" ? "Off" : info.session}</div>
    `;
    cell.addEventListener("click", () => {
      if (info.session === "REST") return;
      openSession(info.session, info.day);
    });
    grid.appendChild(cell);
  });
}

document.getElementById("completeBtn").addEventListener("click", () => {
  const day = state.currentDay;
  if (!state.completed.includes(day)) {
    state.completed.push(day);
    saveState();
    renderHero();
    renderProgress();
  }
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reiniciar progreso del bloque? Empezara desde el dia 1.")) {
    state.completed = [];
    state.currentDay = 1;
    saveState();
    renderHero();
    renderProgress();
  }
});

// ============== PLAN: CALENDARIO ==============
function renderCalendar() {
  const w1 = document.getElementById("calWeek1");
  const w2 = document.getElementById("calWeek2");
  w1.innerHTML = "";
  w2.innerHTML = "";
  CALENDAR.forEach(info => {
    const li = document.createElement("li");
    const isRest = info.session === "REST";
    if (info.intensity === "high") li.classList.add("high");
    if (isRest) li.classList.add("rest");
    li.innerHTML = `
      <div>
        <div class="cal-day">${info.weekday}</div>
        <div class="cal-sess">${isRest ? "Descanso" : "Sesion " + info.session + " - " + info.label}</div>
      </div>
      <div class="cal-day">${isRest ? "" : info.minutes + " min"}</div>
    `;
    if (!isRest) {
      li.addEventListener("click", () => openSession(info.session, info.day));
    }
    (info.week === 1 ? w1 : w2).appendChild(li);
  });
}

// ============== PLAN: SESIONES ==============
function renderSessions() {
  const container = document.getElementById("sessionsContainer");
  container.innerHTML = "";
  const order = ["A", "B", "C", "D", "A+", "B+", "D-"];
  order.forEach(code => {
    container.appendChild(buildSessionCard(SESSIONS[code]));
  });
}

function buildSessionCard(sess) {
  const card = document.createElement("div");
  card.className = "session-card";
  const intensityClass = sess.intensity === "high" ? "" : (sess.intensity === "medium" ? "med" : "low");
  let blocksHtml = "";
  sess.blocks.forEach(b => {
    blocksHtml += `
      <div class="block-item">
        <div class="block-head">
          <span class="block-name">${b.name}</span>
          <span class="block-time">${b.time}</span>
        </div>
        <div class="block-detail">${escapeHtml(b.detail)}</div>
      </div>
    `;
  });
  let variantHtml = "";
  if (sess.variantTitle) {
    variantHtml = `<div class="variant"><strong>${sess.variantTitle}:</strong> ${escapeHtml(sess.variant)}</div>`;
  } else if (sess.note) {
    variantHtml = `<div class="variant"><strong>Nota:</strong> ${escapeHtml(sess.note)}</div>`;
  }
  card.innerHTML = `
    <span class="sess-label ${intensityClass}">Sesion ${sess.code}</span>
    <h2>${sess.title}</h2>
    <div class="sess-time">${sess.minutes} min - ${intensityLabel(sess.intensity)}</div>
    <div class="sess-goal">${escapeHtml(sess.goal)}</div>
    <div class="block-list">${blocksHtml}</div>
    ${variantHtml}
  `;
  return card;
}

function intensityLabel(i) {
  return i === "high" ? "Carga alta" : i === "medium" ? "Carga media" : i === "low" ? "Ligera" : "Descanso";
}

// ============== TECNICA: EJERCICIOS ==============
function renderExercises() {
  const container = document.getElementById("exercisesContainer");
  container.innerHTML = "";
  EXERCISES.forEach(ex => {
    const card = document.createElement("div");
    card.className = "exercise";
    let howHtml = "";
    if (ex.how) {
      howHtml = `<h3>Como</h3><ol>${ex.how.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol>`;
    }
    if (ex.variants) {
      howHtml = ex.variants.map(v =>
        `<h3>${escapeHtml(v.sub)}</h3><ol>${v.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol>`
      ).join("");
    }
    let errHtml = "";
    if (ex.errors) {
      errHtml = `<h3>Errores comunes</h3><ul class="err">${ex.errors.map(e => `<li>${escapeHtml(e)}</li>`).join("")}</ul>`;
    }
    let signalHtml = "";
    if (ex.signals) {
      signalHtml = `<div class="signal"><strong>Senales para parar.</strong><ul>${ex.signals.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul></div>`;
    }
    let forbidHtml = "";
    if (ex.forbidden) {
      forbidHtml = `<h3>Lo prohibido</h3><ul class="err">${ex.forbidden.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`;
    }
    card.innerHTML = `
      <div class="exercise-num">Ejercicio ${ex.n}</div>
      <h2>${escapeHtml(ex.title)}</h2>
      <h3>Por que</h3>
      <p class="why">${escapeHtml(ex.why)}</p>
      ${howHtml}
      ${errHtml}
      ${forbidHtml}
      ${signalHtml}
    `;
    container.appendChild(card);
  });
}

// ============== MODAL DE SESION ==============
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
document.getElementById("modalClose").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);

function openSession(code, day) {
  const sess = SESSIONS[code];
  if (!sess) return;
  modalContent.innerHTML = "";
  modalContent.appendChild(buildSessionCard(sess));
  if (day) {
    const note = document.createElement("p");
    note.className = "muted";
    note.style.textAlign = "center";
    note.style.fontSize = "12px";
    note.textContent = `Programada para el dia ${day}`;
    modalContent.appendChild(note);
  }
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// ============== AUTOEVALUACION ==============
function bindSelfEval() {
  const ranges = document.querySelectorAll(".self-eval input[type=range]");
  const out = document.getElementById("evalOutput");
  const todayKey = new Date().toISOString().slice(0, 10);
  const saved = state.evaluations[todayKey];
  if (saved) {
    ranges.forEach(r => { if (saved[r.dataset.eval] != null) r.value = saved[r.dataset.eval]; });
  }
  function update() {
    const vals = Array.from(ranges).map(r => +r.value);
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    out.textContent = `Promedio: ${avg.toFixed(1)}/10`;
    const lows = vals.filter(v => v < 5).length;
    if (lows >= 2) {
      out.innerHTML += `<br><span style="color:#c8312b;font-size:12px;font-weight:500">2+ valores bajo 5: considera Sesion C mañana</span>`;
    }
  }
  ranges.forEach(r => r.addEventListener("input", update));
  update();
  document.getElementById("saveEval").addEventListener("click", () => {
    const data = {};
    ranges.forEach(r => { data[r.dataset.eval] = +r.value; });
    state.evaluations[todayKey] = data;
    saveState();
    const btn = document.getElementById("saveEval");
    const original = btn.textContent;
    btn.textContent = "Guardado ✓";
    setTimeout(() => { btn.textContent = original; }, 1500);
  });
}

// ============== HELPERS ==============
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ============== INIT ==============
renderHero();
renderProgress();
renderCalendar();
renderSessions();
renderExercises();
bindSelfEval();
