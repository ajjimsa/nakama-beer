const friends = [
  {
    id: "cinefilo",
    name: "Albert",
    type: "Cinéfilo intenso",
    color: "#f0b64b",
    openers: [
      "Esto lo resolvía Almodóvar con una llamada incómoda y una cocina roja.",
      "Tu problema pide una película lenta, no una decisión rápida.",
      "Antes de actuar, mírate una de esas donde nadie sabe querer bien.",
    ],
    advice: [
      "haz palomitas, escribe lo que de verdad te pasa y no mandes ningún mensaje hasta que salgan los créditos.",
      "convierte el drama en escena eliminada: bonita de recordar, pésima para volver a rodar.",
      "si te suena a secuela, probablemente no hacía falta.",
    ],
  },
  {
    id: "antisistema",
    name: "Perez",
    type: "Persona que lo discute todo",
    color: "#ff5c4d",
    openers: [
      "La culpa de esto, como casi todo, es de una estructura que nos quiere cansados.",
      "No es tu ex, es el sistema empujándote al consumo emocional.",
      "Esto empezó con la especulación y acabó en tus notificaciones.",
    ],
    advice: [
      "apaga el móvil, sal a la calle y no compres nada que prometa arreglarte por dentro.",
      "organiza una asamblea contigo mismo y vota no hacer el ridículo esta noche.",
      "bloquea el impulso, no a la persona. Bueno, quizá también a la persona.",
    ],
  },
  {
    id: "gymbro",
    name: "Álex",
    type: "Gymbro con shaker",
    color: "#35c1a5",
    openers: [
      "Te falta sudar esta conversación.",
      "Eso se arregla con pierna, agua y dejar de negociar con el cortisol.",
      "Tu drama tiene pinta de déficit de sentadillas.",
    ],
    advice: [
      "haz 40 minutos de zona dos y decide después, cuando tu cerebro vuelva a tener cobertura.",
      "no respondas hasta haber bebido agua y levantado algo pesado que no sea tu dignidad.",
      "si todavía duele después de entrenar, al menos tendrás glúteo y criterio.",
    ],
  },
  {
    id: "bruja",
    name: "Lola",
    type: "Bruja de grupo",
    color: "#b889ff",
    openers: [
      "La energía de esto viene rarísima.",
      "Te lo digo con amor: ese aura está pidiendo ventilación.",
      "He preguntado mentalmente al universo y ha puesto cara de cansancio.",
    ],
    advice: [
      "enciende una vela, tira esa conversación a favoritos nunca y abre una ventana.",
      "si te da ansiedad y no mariposas, no es destino, es alarma.",
      "hazte una limpia, pero empieza limpiando el chat.",
    ],
  },
  {
    id: "bruja-maria",
    name: "María",
    type: "Bruja de grupo",
    color: "#9f79ff",
    openers: [
      "La energía de esto viene rarísima.",
      "Te lo digo con amor: ese aura está pidiendo ventilación.",
      "He preguntado mentalmente al universo y ha puesto cara de cansancio.",
    ],
    advice: [
      "enciende una vela, tira esa conversación a favoritos nunca y abre una ventana.",
      "si te da ansiedad y no mariposas, no es destino, es alarma.",
      "hazte una limpia, pero empieza limpiando el chat.",
    ],
  },
  {
    id: "bruja-diana",
    name: "Diana",
    type: "Bruja de grupo",
    color: "#c28dff",
    openers: [
      "La energía de esto viene rarísima.",
      "Te lo digo con amor: ese aura está pidiendo ventilación.",
      "He preguntado mentalmente al universo y ha puesto cara de cansancio.",
    ],
    advice: [
      "enciende una vela, tira esa conversación a favoritos nunca y abre una ventana.",
      "si te da ansiedad y no mariposas, no es destino, es alarma.",
      "hazte una limpia, pero empieza limpiando el chat.",
    ],
  },
  {
    id: "medico-fiestero",
    name: "Buben",
    type: "Médico pero que es un fiestero",
    color: "#7bd7c1",
    openers: [
      "Esto parece un cuadro leve de malas decisiones con buena hidratación.",
      "Tu problema no es grave, pero sí merece observación en barra alta.",
      "Diagnóstico preliminar: te falta descanso y te sobran impulsos.",
    ],
    advice: [
      "tómate un vaso de agua, baja dos cambios y no te recetes drama por tu cuenta.",
      "salud mental primero, resaca emocional después.",
      "si mañana sigue igual, entonces sí: consulta al colega sobrio y no al grupo de WhatsApp.",
    ],
  },
  {
    id: "emprendedor",
    name: "Nacho",
    type: "Emprendedor insufrible",
    color: "#62a8ff",
    openers: [
      "Yo esto lo veo como una oportunidad de marca personal.",
      "Hay que pivotar emocionalmente.",
      "Tu problema tiene mala conversión, pero buen aprendizaje.",
    ],
    advice: [
      "haz un MVP de ti pasando del tema y mide retención en 48 horas.",
      "no inviertas más capital emocional en una ronda que ya cerró.",
      "si no escala paz mental, se mata la feature.",
    ],
  },
  {
    id: "terapia",
    name: "Marta",
    type: "La de terapia",
    color: "#ff8fb3",
    openers: [
      "Voy a intentar no proyectar, pero ya estoy proyectando.",
      "Esto huele a patrón, cariño.",
      "No quiero diagnosticar en una mesa, pero tengo hipótesis.",
    ],
    advice: [
      "pregúntate qué necesidad estás intentando cubrir antes de escribir una frase larguísima.",
      "contesta desde tu adulto funcional, no desde tu adolescente con WiFi.",
      "pon un límite sencillo y luego no lo conviertas en PowerPoint.",
    ],
  },
  {
    id: "futbolero",
    name: "Sergio",
    type: "Todo es fútbol",
    color: "#95d65a",
    openers: [
      "Esto es gestión de vestuario.",
      "Ahora mismo estás jugando con defensa de tres y cero autoestima.",
      "Hay partidos que se ganan no saliendo al campo.",
    ],
    advice: [
      "no hagas cambios en caliente; espera al descanso y mira el marcador real.",
      "si te presionan arriba, despeja sencillo: 'lo pienso y te digo'.",
      "hoy toca bloque bajo, dormir bien y no regalar penaltis.",
    ],
  },
  {
    id: "gastronomo",
    name: "Bea",
    type: "Foodie dramática",
    color: "#ffcf6e",
    openers: [
      "Esto con hambre se ve peor, te lo digo ya.",
      "Tu vida necesita sal, no otro mensaje ambiguo.",
      "La textura emocional de esto está pasada de cocción.",
    ],
    advice: [
      "come algo decente, pide consejo otra vez y verás que el 30% era bajón de azúcar.",
      "si te deja mal cuerpo, no repitas plato por nostalgia.",
      "hazte una tortilla, que al menos una cosa te salga redonda hoy.",
    ],
  },
];

const sampleProblems = [
  "Mi ex me ha escrito 'hey' después de tres meses y mi dignidad se ha ido a por tabaco.",
  "Quiero dejar mi trabajo, pero también quiero pagar el alquiler y comer cosas con más de dos ingredientes.",
  "Mi amigo siempre llega tarde y hoy dice que cinco minutos, lo cual en su idioma son cuarenta.",
  "He conocido a alguien increíble, pero usa frases motivacionales en LinkedIn sin ironía.",
  "Me he apuntado al gimnasio para cambiar mi vida y ya estoy negociando no ir el segundo día.",
];

const state = {
  round: 0,
  selectedIds: new Set(["cinefilo", "antisistema", "gymbro", "terapia"]),
  customFriends: [],
  thread: [],
  streaming: false,
  activeProblem: "",
};

const grid = document.querySelector("#friends-grid");
const template = document.querySelector("#friend-template");
const form = document.querySelector("#advice-form");
const problemInput = document.querySelector("#problem");
const counter = document.querySelector("#counter");
const resultTitle = document.querySelector("#result-title");
const promptPreview = document.querySelector("#prompt-preview");
const chatNode = document.querySelector("#chat");
const roundLabel = document.querySelector("#round-label");
const followupForm = document.querySelector("#followup-form");
const followupInput = document.querySelector("#followup");
const selectionCount = document.querySelector("#selection-count");
const askButton = document.querySelector("#ask-button");
const followupButton = document.querySelector("#followup-button");
const demoBanner = document.querySelector("#demo-banner");
const demoBannerText = document.querySelector("#demo-banner-text");

function allFriends() {
  return [...friends, ...state.customFriends];
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function pick(list, seed) {
  return list[Math.abs(seed) % list.length];
}

function hashText(text) {
  return [...text].reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

function makeAdvice(friend, problem, index) {
  const seed = hashText(problem + friend.name + index);
  if (friend.custom) {
    const customOpeners = [
      `Como ${friend.type.toLowerCase()}, esto me activa una alarma muy específica.`,
      `Te hablo desde mi especialidad absurda: ${friend.type.toLowerCase()}.`,
      `No sé si ayuda, pero mi personaje de ${friend.type.toLowerCase()} tiene una teoría.`,
    ];
    const customAdvice = [
      "baja el volumen del drama, haz una cosa concreta y no conviertas una duda en temporada completa.",
      "contesta como si mañana tuvieras que defenderlo en voz alta delante de tus colegas.",
      "si necesitas justificarlo con ocho capturas, igual la respuesta ya venía escrita.",
    ];
    return `${pick(customOpeners, seed)} ${pick(customAdvice, seed + 5)}`;
  }

  const followUps = [
    "yo haría esto:",
    "si me pasa a mí, te diría:",
    "te soy sincero, yo iría por aquí:",
    "a mí me suena a que conviene hacer esto:",
    "si te digo lo que pienso, sería:",
  ];

  return `${pick(friend.openers, seed)} ${pick(followUps, seed + 3)} ${pick(friend.advice, seed + 7)}`;
}

function textNode(tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  return node;
}

function getSelectedFriends() {
  return allFriends().filter((friend) => state.selectedIds.has(friend.id));
}

function updateSelectionCount() {
  const count = getSelectedFriends().length;
  selectionCount.textContent = count === 1 ? "1 sentado" : `${count} sentados`;
}

function setBusy(isBusy) {
  askButton.disabled = isBusy;
  followupButton.disabled = isBusy;
  followupInput.disabled = isBusy;
  askButton.textContent = isBusy ? "La mesa está escribiendo..." : "Pedir consejo";
  followupButton.textContent = isBusy ? "Escuchando..." : "Seguir conversación";
}

async function getAiReplies(problem, mode, selected) {
  let response;
  try {
    response = await fetch("/api/advice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        problem,
        mode,
        friends: selected.map((friend) => ({
          id: friend.id,
          name: friend.name,
          type: friend.type,
        })),
        history: state.thread.map((message) => ({
          role: message.role,
          text: message.text,
          friend: message.friend
            ? {
                id: message.friend.id,
                name: message.friend.name,
                type: message.friend.type,
              }
            : null,
        })),
      }),
    });
  } catch {
    throw new Error("No hay servidor. Arranca con npm run dev y abre http://localhost:4173");
  }

  const raw = await response.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("Respuesta inválida del servidor. Usa http://localhost:4173 con npm run dev.");
  }

  if (!response.ok) throw new Error(data.error || "Gemini se ha quedado mirando al vaso.");

  const demoFriendIds = new Set(
    data.replies.filter((reply) => reply.demo).map((reply) => reply.friendId),
  );

  return {
    replies: new Map(data.replies.map((reply) => [reply.friendId, reply.text])),
    demoFriendIds,
    source: data.source || (demoFriendIds.size ? "partial" : "ai"),
  };
}

function setDemoBanner(mode, detail = "") {
  if (mode === "off") {
    demoBanner.hidden = true;
    demoBannerText.textContent = "";
    return;
  }

  const messages = {
    full: "Frases locales de respaldo porque Gemini no ha respondido.",
    partial: "Alguna respuesta es de respaldo local, no de Gemini.",
  };

  demoBanner.hidden = false;
  demoBanner.dataset.mode = mode;
  demoBannerText.textContent = detail ? `${messages[mode]} ${detail}` : messages[mode];
}

function updateDemoBannerForRound(roundDemoFlags, apiError = "") {
  const demoCount = roundDemoFlags.filter(Boolean).length;
  if (!demoCount) {
    setDemoBanner("off");
    return;
  }

  if (demoCount === roundDemoFlags.length) {
    setDemoBanner("full", apiError ? `(${apiError})` : "");
    return;
  }

  setDemoBanner("partial");
}

function chatMessage(role, friend, text, status = "", demo = false) {
  return {
    role,
    friend,
    text,
    status,
    demo,
  };
}

function renderThread() {
  chatNode.innerHTML = "";
  state.thread.forEach((message) => {
    const row = document.createElement("article");
    row.className = `chat-message chat-message--${message.role}${message.status ? ` chat-message--${message.status}` : ""}`;

    const avatar = textNode("span", message.role === "user" ? "YO" : initials(message.friend.name), "chat-message__avatar");
    avatar.style.setProperty("--avatar-bg", message.role === "user" ? "#62a8ff" : message.friend.color);

    const bubble = document.createElement("div");
    bubble.className = "chat-message__bubble";

    const meta = document.createElement("div");
    meta.className = "chat-message__meta";
    meta.append(
      textNode("strong", message.role === "user" ? "Tú" : `${message.friend.name}`),
      textNode("span", message.role === "user" ? "drama" : message.friend.type),
    );
    if (message.demo) {
      meta.append(textNode("span", "demo", "chat-message__tag"));
    }

    bubble.append(meta, textNode("p", message.text));
    row.append(avatar, bubble);
    chatNode.append(row);
  });

  chatNode.scrollTop = chatNode.scrollHeight;
}

async function typeMessage(message, delay = 700) {
  state.thread.push(message);
  renderThread();
  await sleep(delay);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function renderFriends() {
  grid.innerHTML = "";
  allFriends().forEach((friend) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const input = node.querySelector("input");
    const avatar = node.querySelector(".friend-card__avatar");
    input.checked = state.selectedIds.has(friend.id);
    input.addEventListener("change", () => {
      if (input.checked) state.selectedIds.add(friend.id);
      else state.selectedIds.delete(friend.id);
      updateSelectionCount();
    });
    avatar.textContent = initials(friend.name);
    avatar.style.setProperty("--avatar-bg", friend.color);
    node.querySelector("strong").textContent = friend.name;
    node.querySelector("small").textContent = friend.type;
    grid.append(node);
  });
  updateSelectionCount();
}

async function generate(problem, mode = "new") {
  if (state.streaming) return;

  const selected = getSelectedFriends();
  if (!selected.length) {
    showToast("Elige al menos un colega con opinión pésima");
    return;
  }

  if (mode === "new") {
    state.thread = [];
    state.activeProblem = problem;
    state.round = 0;
    resultTitle.textContent = "La mesa ha empezado a hablar";
    setDemoBanner("off");
  } else {
    state.activeProblem = state.activeProblem || problem;
  }

  state.streaming = true;
  setBusy(true);
  state.round += 1;
  roundLabel.textContent = `Ronda ${state.round}`;
  promptPreview.textContent = state.activeProblem;

  const userText = mode === "new" ? problem : problem || state.activeProblem;
  await typeMessage(chatMessage("user", null, userText));

  let aiResult = null;
  let apiError = "";
  try {
    aiResult = await getAiReplies(userText, mode, selected);
  } catch (error) {
    apiError = error.message;
    showToast(error.message);
  }

  const pacing = mode === "new" ? 1300 : 1000;
  const roundDemoFlags = [];
  for (let index = 0; index < selected.length; index += 1) {
    const friend = selected[index];
    const aiText = aiResult?.replies.get(friend.id);
    const isDemo = !aiText || Boolean(aiResult?.demoFriendIds.has(friend.id));
    const text = aiText || makeAdvice(friend, userText, state.round + index + (mode === "new" ? 0 : 17));
    roundDemoFlags.push(isDemo);
    state.thread.push(chatMessage("friend", friend, "…", "typing"));
    renderThread();
    await sleep(pacing + index * 120);
    state.thread.pop();
    state.thread.push(chatMessage("friend", friend, text, "", isDemo));
    renderThread();
    await sleep(700);
  }

  updateDemoBannerForRound(roundDemoFlags, apiError);
  state.streaming = false;
  setBusy(false);
  followupInput.value = "";
  followupInput.focus();
}

function currentShareText() {
  if (!state.thread.length) return "Nakama Beer: mete tu drama y deja que tus colegas lo arreglen fatal.";
  const lines = [`Nakama Beer - ${promptPreview.textContent}`, ""];
  state.thread.forEach((message) => {
    if (message.role === "user") lines.push(`Tú: ${message.text}`);
    else lines.push(`${message.friend.name}: ${message.text}`);
  });
  return lines.join("\n");
}

async function copyText() {
  await navigator.clipboard.writeText(currentShareText());
  showToast("Copiado");
}

function downloadImage() {
  const canvas = document.createElement("canvas");
  const width = 1080;
  const padding = 54;
  const ctx = canvas.getContext("2d");
  ctx.font = "900 52px system-ui";

  const lines = [];
  state.thread.forEach((message) => {
    lines.push({ text: message.role === "user" ? "Tú" : `${message.friend.name} · ${message.friend.type}`, strong: true, color: message.role === "user" ? "#62a8ff" : message.friend.color });
    lines.push(...wrap(ctx, message.text, width - padding * 2 - 26).map((line) => ({ text: line })));
    lines.push({ spacer: true });
  });

  canvas.height = Math.max(900, 260 + lines.length * 42);
  const gradient = ctx.createLinearGradient(0, 0, width, canvas.height);
  gradient.addColorStop(0, "#211712");
  gradient.addColorStop(0.55, "#161918");
  gradient.addColorStop(1, "#2a1716");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, canvas.height);

  ctx.fillStyle = "#fff8ed";
  ctx.font = "900 54px system-ui";
  ctx.fillText("Nakama Beer", padding, 88);
  ctx.fillStyle = "#d8cbb7";
  ctx.font = "600 30px system-ui";
  wrap(ctx, promptPreview.textContent, width - padding * 2).forEach((line, index) => {
    ctx.fillText(line, padding, 146 + index * 38);
  });

  let y = 260;
  lines.forEach((line) => {
    if (line.spacer) {
      y += 18;
      return;
    }
    ctx.fillStyle = line.color || "#fff8ed";
    ctx.font = line.strong ? "900 30px system-ui" : "500 30px system-ui";
    ctx.fillText(line.text, padding, y);
    y += 40;
  });

  const link = document.createElement("a");
  link.download = `nakama-beer-ronda-${state.round || 0}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 1800);
}

problemInput.addEventListener("input", () => {
  counter.textContent = `${problemInput.value.length}/360`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generate(problemInput.value.trim(), "new");
});

document.querySelector("#random-problem").addEventListener("click", () => {
  problemInput.value = pick(sampleProblems, Date.now());
  problemInput.dispatchEvent(new Event("input"));
  problemInput.focus();
});

document.querySelector("#select-all").addEventListener("click", () => {
  allFriends().forEach((friend) => state.selectedIds.add(friend.id));
  renderFriends();
  showToast("Mesa llena");
});

document.querySelector("#reset").addEventListener("click", () => {
  problemInput.value = "";
  problemInput.dispatchEvent(new Event("input"));
  state.thread = [];
  state.activeProblem = "";
  resultTitle.textContent = "La mesa todavía está callada";
  promptPreview.textContent = "Escribe un problema y deja que tus amistades lo empeoren con cariño.";
  roundLabel.textContent = "Ronda 0";
  setDemoBanner("off");
  renderThread();
  updateSelectionCount();
});

document.querySelector("#add-friend").addEventListener("click", () => {
  const name = document.querySelector("#friend-name").value.trim();
  const type = document.querySelector("#friend-archetype").value.trim();
  if (!name || !type) {
    showToast("Pon nombre y obsesión");
    return;
  }

  const id = `custom-${Date.now()}`;
  state.customFriends.push({
    id,
    name,
    type,
    color: ["#35c1a5", "#f0b64b", "#62a8ff", "#ff8fb3"][state.customFriends.length % 4],
    custom: true,
  });
  state.selectedIds.add(id);
  document.querySelector("#friend-name").value = "";
  document.querySelector("#friend-archetype").value = "";
  renderFriends();
});

document.querySelector("#copy-text").addEventListener("click", copyText);
document.querySelector("#download-image").addEventListener("click", downloadImage);

followupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = followupInput.value.trim();
  if (!message) return;
  if (!state.thread.length) {
    showToast("Primero suelta el drama inicial");
    return;
  }
  await generate(message, "followup");
});

renderFriends();
renderThread();
