"use strict";

// ---------------------------------------------------------------------------
// Configuración
// ---------------------------------------------------------------------------
const SCOPES = "user-read-playback-state user-modify-playback-state";
const AUTH_URL = "https://accounts.spotify.com/authorize";
const TOKEN_URL = "https://accounts.spotify.com/api/token";
const API = "https://api.spotify.com/v1";

const KEY = {
  clientId: "hits.clientId",
  token: "hits.token",
  verifier: "hits.pkceVerifier",
  state: "hits.pkceState",
  prefs: "hits.prefs",
  played: "hits.played",
  uriCache: "hits.uriCache",
  device: "hits.deviceId",
  deviceChoice: "hits.deviceChoice",
};

// Cada modo usa su lista. Las entradas empiezan siempre por [canción, artista, año, origen].
const SOURCES = { music: SONGS, movies: MOVIES };
const ALL_YEARS = [...SONGS, ...MOVIES].map((s) => s[2]);
const MIN_YEAR = Math.min(...ALL_YEARS);
const MAX_YEAR = Math.max(...ALL_YEARS);

// La redirect URI es la propia página, sin "index.html" ni parámetros.
const REDIRECT_URI = location.origin + location.pathname.replace(/index\.html$/, "");

// ---------------------------------------------------------------------------
// Utilidades de almacenamiento
// ---------------------------------------------------------------------------
const store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  del(key) {
    localStorage.removeItem(key);
  },
};

const $ = (id) => document.getElementById(id);

function setStatus(msg, isError = false) {
  if (!isError && $("btn-open-spotify")) $("btn-open-spotify").hidden = true;
  const el = $("status");
  el.textContent = msg || "";
  el.classList.toggle("error", isError);
}

// ---------------------------------------------------------------------------
// Autenticación (Authorization Code + PKCE, sin servidor)
// ---------------------------------------------------------------------------
function randomString(len) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

async function sha256Base64Url(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function login() {
  const clientId = store.get(KEY.clientId);
  if (!clientId) {
    openSettings();
    return;
  }
  const verifier = randomString(64);
  const state = randomString(16);
  store.set(KEY.verifier, verifier);
  store.set(KEY.state, state);

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    code_challenge_method: "S256",
    code_challenge: await sha256Base64Url(verifier),
    state,
  });
  location.assign(`${AUTH_URL}?${params}`);
}

async function requestToken(body) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error_description || data.error || `Error de token (${res.status})`);
  }
  const previous = store.get(KEY.token) || {};
  const token = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || previous.refresh_token,
    expires_at: Date.now() + data.expires_in * 1000,
    scope: data.scope ?? previous.scope ?? "",
  };
  store.set(KEY.token, token);
  return token;
}

async function handleRedirect() {
  const params = new URLSearchParams(location.search);
  if (!params.has("code") && !params.has("error")) return;

  // Limpia la URL para que recargar no repita el intercambio.
  history.replaceState(null, "", REDIRECT_URI);

  if (params.has("error")) {
    throw new Error(`Spotify rechazó el acceso: ${params.get("error")}`);
  }
  if (params.get("state") !== store.get(KEY.state)) {
    throw new Error("La respuesta de Spotify no coincide con la petición. Vuelve a conectar.");
  }
  await requestToken({
    grant_type: "authorization_code",
    code: params.get("code"),
    redirect_uri: REDIRECT_URI,
    client_id: store.get(KEY.clientId),
    code_verifier: store.get(KEY.verifier),
  });
  store.del(KEY.verifier);
  store.del(KEY.state);

  const missing = missingScopes();
  if (missing.length) {
    throw new Error(
      `Spotify no ha concedido estos permisos: ${missing.join(", ")}. ` +
        `Permisos recibidos: "${store.get(KEY.token)?.scope || "ninguno"}".`
    );
  }
}

function missingScopes() {
  const granted = (store.get(KEY.token)?.scope || "").split(/\s+/);
  return SCOPES.split(" ").filter((s) => !granted.includes(s));
}

let refreshing = null;

async function getAccessToken() {
  const token = store.get(KEY.token);
  if (!token) throw new NotLoggedIn();
  if (Date.now() < token.expires_at - 60_000) return token.access_token;
  return (await refreshToken()).access_token;
}

function refreshToken() {
  const token = store.get(KEY.token);
  if (!token || !token.refresh_token) return Promise.reject(new NotLoggedIn());
  // Evita dos refrescos simultáneos si el usuario pulsa varias veces.
  refreshing ??= requestToken({
    grant_type: "refresh_token",
    refresh_token: token.refresh_token,
    client_id: store.get(KEY.clientId),
  })
    .catch((err) => {
      store.del(KEY.token);
      throw new NotLoggedIn(err.message);
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

class NotLoggedIn extends Error {
  constructor(msg = "Sesión de Spotify caducada. Vuelve a conectar.") {
    super(msg);
  }
}

// ---------------------------------------------------------------------------
// Llamadas a la Web API
// ---------------------------------------------------------------------------
async function api(path, { method = "GET", body, retried = false } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: {
      Authorization: `Bearer ${await getAccessToken()}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && !retried) {
    await refreshToken();
    return api(path, { method, body, retried: true });
  }
  if (res.status === 429 && !retried) {
    const wait = Number(res.headers.get("Retry-After") || 1);
    await new Promise((r) => setTimeout(r, Math.min(wait, 10) * 1000));
    return api(path, { method, body, retried: true });
  }

  const text = await res.text();
  const data = text ? safeJson(text) : null;
  if (!res.ok) {
    const detail = data?.error?.message || text.slice(0, 200) || `Error ${res.status}`;
    const endpoint = `${method} ${path.split("?")[0]}`;
    const err = new Error(`Spotify (${endpoint}, ${res.status}): ${detail}`);
    err.status = res.status;
    err.reason = data?.error?.reason;
    throw err;
  }
  return data;
}

function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Buscar la canción de la lista en Spotify
// ---------------------------------------------------------------------------
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// Quita "(Remastered 2011)", "- Live", etc.
const baseTitle = (t) => t.replace(/\s*[([].*?[)\]]/g, " ").split(" - ")[0].trim() || t;

// "Miguel Bosé con Bimba Bosé" → "Miguel Bosé"; "Alaska y Dinarama" → "Alaska" (Spotify lo encuentra igual).
const mainArtist = (a) => a.split(/\s+(?:&|con|y|feat\.?|ft\.?|with|x|vs\.)\s+|,/i)[0].trim();

// Con \b para que "live" no descarte "Stayin' Alive".
const UNWANTED = /\b(karaoke|tribute|cover|instrumental|made famous|originally performed|8 bit|lullaby|re recorded|live|en directo|en vivo|sped up|slowed)\b/;

function sameArtist(candidate, wanted) {
  const a = norm(candidate);
  const b = norm(wanted);
  if (a === b) return true;
  // Coincidencias parciales solo con nombres largos para evitar falsos positivos.
  return b.length >= 4 && (a.includes(b) || (a.length >= 4 && b.includes(a)));
}

function sameTitle(candidate, wanted) {
  const a = norm(baseTitle(candidate));
  const b = norm(baseTitle(wanted));
  return a === b || a.startsWith(b + " ") || b.startsWith(a + " ");
}

function pickBest(tracks, song) {
  const [title, artist, year] = song;
  const wantedArtist = mainArtist(artist);
  const titleNorm = norm(title);

  let best = null;
  let bestScore = Infinity;

  for (const t of tracks) {
    if (!t || !t.uri || t.is_playable === false) continue;
    if (!sameTitle(t.name, title)) continue;
    if (!t.artists.some((a) => sameArtist(a.name, wantedArtist))) continue;

    const haystack = norm(`${t.name} ${t.album?.name || ""}`);
    if (UNWANTED.test(haystack) && !UNWANTED.test(titleNorm)) continue;

    const released = parseInt(t.album?.release_date, 10) || year + 30;
    let score = Math.abs(released - year);
    if (t.album?.album_type === "compilation") score += 5;
    if (/remix/.test(haystack) && !/remix/.test(titleNorm)) score += 10;

    if (score < bestScore) {
      best = t;
      bestScore = score;
    }
  }
  return best;
}

// "market=from_token" necesita leer el país de la cuenta, y Spotify lo rechaza
// con "Insufficient client scope". Se usa el catálogo de España directamente.
const MARKET = "ES";

async function searchTracks(q) {
  const params = new URLSearchParams({ q, type: "track", limit: "10", market: MARKET });
  let data;
  try {
    data = await api(`/search?${params}`);
  } catch (err) {
    if (err.status !== 403) throw err;
    // Plan B: repetir la búsqueda sin "market".
    params.delete("market");
    data = await api(`/search?${params}`);
  }
  return data?.tracks?.items || [];
}

const songKey = (s) => `${s[0]}|${s[1]}`;

// La carátula mediana (unos 300 px) que muestra Spotify; si no hay, la primera disponible.
function coverOf(track) {
  const images = track?.album?.images || [];
  return (images.find((i) => i.width && i.width <= 320 && i.width >= 200) || images[0])?.url || "";
}

// Las canciones guardadas en versiones anteriores no tienen carátula: se pide a Spotify y se guarda.
async function coverFor(song, found) {
  if (found.image) return found.image;
  const id = found.uri.split(":").pop();
  const track = await api(`/tracks/${id}`);
  found.image = coverOf(track);
  const cache = store.get(KEY.uriCache, {});
  if (cache[songKey(song)]) {
    cache[songKey(song)].image = found.image;
    store.set(KEY.uriCache, cache);
  }
  return found.image;
}

async function resolveSong(song) {
  const cache = store.get(KEY.uriCache, {});
  const key = songKey(song);
  if (key in cache) return cache[key];

  // Los ":" y comillas rompen la sintaxis de filtros de Spotify.
  const clean = (s) => s.replace(/[:"]/g, " ").replace(/\s+/g, " ").trim();
  const title = clean(baseTitle(song[0]));
  const artist = clean(mainArtist(song[1]));

  let track = pickBest(await searchTracks(`track:${title} artist:${artist}`), song);
  if (!track) track = pickBest(await searchTracks(`${title} ${artist}`), song);

  const result = track ? { uri: track.uri, name: track.name, image: coverOf(track) } : null;
  cache[key] = result;
  store.set(KEY.uriCache, cache);
  return result;
}

// ---------------------------------------------------------------------------
// Reproducción en un dispositivo Spotify Connect (la app de Spotify del iPhone)
// ---------------------------------------------------------------------------
async function listDevices() {
  const { devices = [] } = (await api("/me/player/devices")) || {};
  return devices.filter((d) => d.id && !d.is_restricted);
}

const DEVICE_ICONS = { Smartphone: "📱", Computer: "💻", Speaker: "🔊", TV: "📺", Tablet: "📱", CastAudio: "🔊", CastVideo: "📺", AVR: "🔊", Automobile: "🚗" };

// Rellena el selector de dispositivo. "auto" = el iPhone (opción por defecto).
async function refreshDeviceSelect() {
  const select = $("device-select");
  const chosen = store.get(KEY.deviceChoice); // { id, name } o null
  let devices = [];
  try {
    devices = await listDevices();
  } catch (err) {
    handleError(err);
  }
  select.replaceChildren(new Option("📱 iPhone (automático)", "auto"));
  for (const d of devices) {
    select.add(new Option(`${DEVICE_ICONS[d.type] || "🎵"} ${d.name}`, d.id));
  }
  // Si el dispositivo elegido no está ahora en la lista, se muestra igualmente para no perderlo.
  if (chosen && !devices.some((d) => d.id === chosen.id)) {
    select.add(new Option(`${chosen.name} (no disponible ahora)`, chosen.id));
  }
  select.value = chosen ? chosen.id : "auto";
}

function saveDeviceChoice() {
  const select = $("device-select");
  if (select.value === "auto") {
    store.del(KEY.deviceChoice);
  } else {
    const name = select.selectedOptions[0].textContent.replace(/^\S+\s/, "").replace(/ \(no disponible ahora\)$/, "");
    store.set(KEY.deviceChoice, { id: select.value, name });
  }
}

async function pickDevice() {
  const devices = await listDevices();

  // 1) Dispositivo elegido a mano en el selector.
  const chosen = store.get(KEY.deviceChoice);
  if (chosen) {
    const device = devices.find((d) => d.id === chosen.id);
    if (device) return device;
    throw new DeviceMissing(
      `«${chosen.name}» no está disponible en Spotify ahora mismo. Enciéndelo o abre Spotify en él, ` +
        "o elige otro dispositivo (o «iPhone (automático)») en el selector."
    );
  }

  // 2) Por defecto, el iPhone: nunca ordenadores, Alexa, altavoces ni teles. Si el iPhone está
  //    conectado a un Bluetooth, Spotify lo sigue viendo como el móvil y suena por el Bluetooth.
  //    iOS duerme Spotify en segundo plano y el móvil tarda en reaparecer: se reintenta un par de veces.
  let list = devices;
  let phones = findPhones(list);
  for (let retry = 0; !phones.length && retry < 2; retry++) {
    await new Promise((r) => setTimeout(r, 1500));
    list = await listDevices();
    phones = findPhones(list);
  }
  if (!phones.length) {
    const others = list.map((d) => `${d.name} (${d.type})`).join(", ");
    throw new DeviceMissing(
      "No encuentro el iPhone en Spotify: la app de Spotify del iPhone está dormida o cerrada. " +
        "Pulsa «Abrir Spotify», pon cualquier canción un segundo y vuelve aquí." +
        (others ? ` (Ahora solo veo: ${others}.)` : "")
    );
  }
  const remembered = store.get(KEY.device);
  const device =
    phones.find((d) => d.id === remembered) || // el mismo móvil de la última vez
    phones.find((d) => d.is_active) ||
    phones[0];
  store.set(KEY.device, device.id);
  return device;
}

class DeviceMissing extends Error {}

function findPhones(devices) {
  return devices.filter(
    (d) => d.type === "Smartphone" || d.type === "Tablet" || /iphone|ipad|m[oó]vil/i.test(d.name)
  );
}

async function playUri(uri) {
  const device = await pickDevice();
  const body = { uris: [uri], position_ms: 0 };
  try {
    await api(`/me/player/play?device_id=${encodeURIComponent(device.id)}`, { method: "PUT", body });
  } catch (err) {
    if (err.status === 403 && err.reason === "PREMIUM_REQUIRED") {
      throw new Error("Spotify dice que esta cuenta no es Premium.");
    }
    if (err.status !== 404) throw err;
    // El dispositivo existe pero está dormido: se activa y se reintenta.
    await api("/me/player", { method: "PUT", body: { device_ids: [device.id], play: false } });
    await new Promise((r) => setTimeout(r, 700));
    await api(`/me/player/play?device_id=${encodeURIComponent(device.id)}`, { method: "PUT", body });
  }
  return device;
}

// ---------------------------------------------------------------------------
// Lógica del juego
// ---------------------------------------------------------------------------
function readPrefs() {
  const prefs = store.get(KEY.prefs, {});
  let from = clampYear(prefs.from ?? 1980);
  let to = clampYear(prefs.to ?? MAX_YEAR);
  if (from > to) [from, to] = [to, from];
  const origin = ["es", "int", "all"].includes(prefs.origin) ? prefs.origin : "all";
  const mode = prefs.mode === "movies" ? "movies" : "music";
  return { from, to, origin, mode };
}

// Lo que ya ha sonado se guarda por modo, para que cada mazo sea independiente.
const playedKey = (mode, s) => `${mode}:${songKey(s)}`;

function clampYear(y) {
  const n = parseInt(y, 10);
  if (Number.isNaN(n)) return MIN_YEAR;
  return Math.min(MAX_YEAR, Math.max(MIN_YEAR, n));
}

function currentPool() {
  const { from, to, origin, mode } = readPrefs();
  const cache = store.get(KEY.uriCache, {});
  return SOURCES[mode].filter(
    (s) =>
      s[2] >= from &&
      s[2] <= to &&
      (origin === "all" || s[3] === origin) &&
      cache[songKey(s)] !== null // descarta las que ya sabemos que no están en Spotify
  );
}

function updatePoolInfo() {
  const { mode } = readPrefs();
  const pool = currentPool();
  const played = new Set(store.get(KEY.played, []));
  const left = pool.filter((s) => !played.has(playedKey(mode, s))).length;
  const what = mode === "movies" ? "canciones de película" : "éxitos";
  $("pool-info").textContent = pool.length
    ? `${pool.length} ${what} en la selección · quedan ${left} sin sonar`
    : "No hay canciones con esta configuración.";
}

let playSeq = 0;

// Historial de lo que ha sonado en esta sesión, para el botón «Anterior».
const playHistory = []; // { song, mode, uri }
let histPos = -1;

function updatePrevButton() {
  $("btn-prev").disabled = histPos <= 0;
}

async function prevSong() {
  if (histPos <= 0) return;
  const seq = ++playSeq;
  const entry = playHistory[histPos - 1];
  setStatus("Volviendo a la anterior…");
  await playUri(entry.uri);
  if (seq !== playSeq) return;
  histPos--;
  showSong(entry.song, entry.mode, entry.found);
  setStatus("");
  updatePrevButton();
}

async function nextSong() {
  const seq = ++playSeq; // si se vuelve a pulsar, esta petición se abandona
  setStatus("Buscando canción…");

  const { mode } = readPrefs();
  const pool = currentPool();
  if (!pool.length) {
    setStatus("No hay canciones con esta configuración. Amplía los años u origen.", true);
    return;
  }

  let played = new Set(store.get(KEY.played, []));
  let candidates = pool.filter((s) => !played.has(playedKey(mode, s)));
  if (!candidates.length) {
    // Mazo agotado: se vuelve a barajar esta selección.
    pool.forEach((s) => played.delete(playedKey(mode, s)));
    candidates = pool.slice();
    setStatus("Ya sonaron todas, se vuelve a barajar…");
  }

  for (let attempt = 0; attempt < 8 && candidates.length; attempt++) {
    const idx = Math.floor(Math.random() * candidates.length);
    const song = candidates.splice(idx, 1)[0];

    const found = await resolveSong(song);
    if (seq !== playSeq) return;
    if (!found) continue; // no está en Spotify: se prueba otra

    await playUri(found.uri);
    if (seq !== playSeq) return;

    played.add(playedKey(mode, song));
    store.set(KEY.played, [...played]);
    playHistory.push({ song, mode, uri: found.uri, found });
    if (playHistory.length > 100) playHistory.shift();
    histPos = playHistory.length - 1;
    updatePrevButton();
    showSong(song, mode, found);
    setStatus("");
    updatePoolInfo();
    return;
  }
  updatePoolInfo();
  setStatus("No he encontrado canciones reproducibles. Vuelve a intentarlo.", true);
}

// La respuesta empieza oculta; "Mostrar respuesta" enseña artista (o película) y año.
function showSong(song, mode, found) {
  const [title, artist, year, , film] = song;
  const cover = $("card-cover");
  cover.hidden = true;
  cover.removeAttribute("src");
  if (found) {
    // Se carga ya (oculta) para que aparezca al instante al pulsar «Mostrar respuesta».
    coverFor(song, found)
      .then((url) => {
        if (url && $("card-artist").dataset.key === songKey(song)) {
          cover.src = url;
          cover.hidden = false;
        }
      })
      .catch(() => {}); // sin carátula no pasa nada
  }
  $("card-artist").dataset.key = songKey(song);
  const isMovie = mode === "movies";
  $("card").hidden = false;
  $("card-answer").hidden = true;
  $("btn-reveal").hidden = false;
  $("card-artist").textContent = isMovie ? film : artist;
  $("card-year").textContent = year;
  $("card-title").textContent = isMovie ? `«${title}» · ${artist}` : title;
  $("card-title").hidden = true;
  $("btn-title").hidden = false;
  $("btn-title").textContent = isMovie ? "Mostrar canción" : "Mostrar título";
}

// ---------------------------------------------------------------------------
// Interfaz
// ---------------------------------------------------------------------------
function showView() {
  const loggedIn = !!store.get(KEY.token);
  $("view-login").hidden = loggedIn;
  $("view-game").hidden = !loggedIn;
  if (loggedIn) {
    renderPrefs();
    refreshDeviceSelect();
  }
}

function renderPrefs() {
  const { from, to, origin, mode } = readPrefs();
  $("year-from").value = from;
  $("year-to").value = to;
  for (const input of document.querySelectorAll('input[name="origin"]')) {
    input.checked = input.value === origin;
  }
  for (const input of document.querySelectorAll('input[name="mode"]')) {
    input.checked = input.value === mode;
  }
  $("year-from").min = $("year-to").min = MIN_YEAR;
  $("year-from").max = $("year-to").max = MAX_YEAR;
  updatePoolInfo();
}

function savePrefs() {
  const origin = document.querySelector('input[name="origin"]:checked')?.value || "all";
  const mode = document.querySelector('input[name="mode"]:checked')?.value || "music";
  store.set(KEY.prefs, { from: $("year-from").value, to: $("year-to").value, origin, mode });
  renderPrefs();
}

function openSettings() {
  $("client-id").value = store.get(KEY.clientId) || "";
  const token = store.get(KEY.token);
  $("granted-scopes").textContent = token
    ? `Permisos concedidos: ${token.scope || "(Spotify no los indicó)"}`
    : "No conectado.";
  $("dlg-settings").showModal();
}

function handleError(err) {
  console.error(err);
  if (err instanceof NotLoggedIn) {
    store.del(KEY.token);
    showView();
  }
  setStatus(err.message || String(err), true);
  $("btn-open-spotify").hidden = !(err instanceof DeviceMissing);
}

function bindEvents() {
  $("btn-login").addEventListener("click", () => login().catch(handleError));
  $("btn-settings").addEventListener("click", openSettings);

  $("btn-save").addEventListener("click", () => {
    const cid = $("client-id").value.trim();
    if (cid !== store.get(KEY.clientId)) {
      store.del(KEY.token); // un Client ID distinto necesita iniciar sesión de nuevo
      showView();
    }
    store.set(KEY.clientId, cid);
  });
  $("btn-logout").addEventListener("click", () => {
    store.del(KEY.token);
    store.del(KEY.device);
    store.del(KEY.deviceChoice);
    $("dlg-settings").close();
    showView();
  });

  $("year-from").addEventListener("change", savePrefs);
  $("year-to").addEventListener("change", savePrefs);
  for (const input of document.querySelectorAll('input[name="origin"], input[name="mode"]')) {
    input.addEventListener("change", savePrefs);
  }

  $("btn-reveal").addEventListener("click", () => {
    $("card-answer").hidden = false;
    $("btn-reveal").hidden = true;
  });

  $("btn-play").addEventListener("click", () => nextSong().catch(handleError));
  $("btn-open-spotify").addEventListener("click", () => {
    location.href = "spotify:"; // abre la app de Spotify; al volver, pulsa ↻ o «Nueva canción»
  });
  $("btn-prev").addEventListener("click", () => prevSong().catch(handleError));
  $("device-select").addEventListener("change", saveDeviceChoice);
  $("btn-devices").addEventListener("click", () => {
    setStatus("");
    refreshDeviceSelect();
  });

  $("btn-pause").addEventListener("click", () => {
    playSeq++;
    api("/me/player/pause", { method: "PUT" })
      .then(() => setStatus("Pausado"))
      .catch((err) => (err.status === 403 ? setStatus("") : handleError(err)));
  });

  $("btn-reset").addEventListener("click", () => {
    store.del(KEY.played);
    updatePoolInfo();
    setStatus("Mazo reiniciado.");
  });

  $("btn-title").addEventListener("click", () => {
    $("card-title").hidden = false;
    $("btn-title").hidden = true;
  });
}

// Un enlace como ".../?cid=XXXX" guarda ese Client ID, para compartir la app sin que nadie lo escriba.
function clientIdFromLink() {
  const params = new URLSearchParams(location.search);
  const cid = params.get("cid");
  if (!cid) return;
  if (/^[0-9a-f]{32}$/i.test(cid.trim())) {
    if (store.get(KEY.clientId) !== cid.trim()) store.del(KEY.token); // otra app: sesión nueva
    store.set(KEY.clientId, cid.trim());
  }
  params.delete("cid");
  const rest = params.toString();
  history.replaceState(null, "", REDIRECT_URI + (rest ? `?${rest}` : ""));
}

function shareLink() {
  const cid = store.get(KEY.clientId);
  return cid ? `${REDIRECT_URI}?cid=${encodeURIComponent(cid)}` : "";
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const label = button.textContent;
    button.textContent = "¡Copiado!";
    setTimeout(() => (button.textContent = label), 1500);
  } catch {
    prompt("Copia este texto:", text);
  }
}

async function init() {
  clientIdFromLink();
  $("redirect-uri").textContent = REDIRECT_URI;
  bindEvents();
  $("btn-copy-redirect").addEventListener("click", (e) => copyText(REDIRECT_URI, e.currentTarget));
  $("btn-copy-share").addEventListener("click", (e) => {
    const link = shareLink();
    if (link) copyText(link, e.currentTarget);
    else setStatus("Guarda primero un Client ID.", true);
  });
  try {
    await handleRedirect();
  } catch (err) {
    handleError(err);
  }
  showView();
  if (!store.get(KEY.clientId)) openSettings();
}

init();
