import { PLATFORM_LOGO } from "./platform-logo.js";

const BRANCHES = ["النحو", "الصرف", "البلاغة", "الأدب", "النصوص", "المطالعة", "الإنشاء"];
const GRADES = [
  "الأول الثانوي الأزهري",
  "الثاني الثانوي الأزهري",
  "الثالث الثانوي الأزهري"
];
const TRACKS = ["علمي", "أدبي"];
const EGYPT_GOVERNORATES = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "الدقهلية",
  "البحر الأحمر",
  "البحيرة",
  "الفيوم",
  "الغربية",
  "الإسماعيلية",
  "المنوفية",
  "المنيا",
  "القليوبية",
  "الوادي الجديد",
  "السويس",
  "أسوان",
  "أسيوط",
  "بني سويف",
  "بورسعيد",
  "دمياط",
  "الشرقية",
  "جنوب سيناء",
  "كفر الشيخ",
  "مطروح",
  "الأقصر",
  "قنا",
  "شمال سيناء"
];
const TEACHER_MAIN_PHOTO = "https://www.mohammedyoussef2027.com/public/heroPhotos/teacher-photo.png";
const DEFAULT_ADMIN_EMAIL = "mohmed@mr.com";
const DEFAULT_ADMIN_PASSWORD = "2026";
const PLATFORM_NAME = "منصة محمد يوسف";
const SITE_ORIGIN = "https://mr-mohamed-yossif-arabic.manasa-moaz.workers.dev";
const COURSE_PRICE_EGP = 500;
const ABSENCE_LESSON_PRICE_EGP = 70;
const PASSWORD_HASH_ITERATIONS = 100000;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const IMAGE_UPLOAD_WINDOW_MS = 20 * 60 * 60 * 1000;
const FORUM_POST_WINDOW_MS = 20 * 60 * 60 * 1000;
const TUTOR_QUOTA_WINDOW_MS = 20 * 60 * 60 * 1000;
const TUTOR_IMAGE_LIMIT = 3;
const MAX_TUTOR_QUESTION_WORDS = 200;
const FORUM_POST_LIMIT = 20;
const FORUM_IMAGE_LIMIT = 3;
const STUDENT_IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const AUTH_ATTEMPT_WINDOW_MS = 20 * 60 * 1000;
const MAX_AUTH_FAILURES = 5;
function generateCenterCodeMY(usedCodes = new Set()) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  const start = arr[0] % 1000;
  for (let offset = 0; offset < 1000; offset++) {
    const code = "MY" + String((start + offset) % 1000).padStart(3, "0");
    if (!usedCodes.has(code)) {
      usedCodes.add(code);
      return code;
    }
  }
  throw new Error("No MY center codes remain.");
}

function normalizeCenterCode(raw) {
  const s = String(raw || "").trim().toUpperCase();
  if (!s) return "";
  if (/^MO\d+$/.test(s)) return s;
  if (s.startsWith("MY")) return s;
  const digits = s.replace(/\D+/g, "");
  return digits ? "MY" + digits : "";
}

function isValidCenterCode(code) {
  return /^MY\d{3}$/.test(code) || /^MO\d+$/.test(code);
}

function normalizePhone(raw) {
  let digits = String(raw || "").replace(/\D+/g, "");
  if (digits.startsWith("0020")) digits = "0" + digits.slice(4);
  else if (digits.startsWith("20") && digits.length === 12) digits = "0" + digits.slice(2);
  return digits;
}

function isValidEgyptianPhone(raw) {
  return /^01[0125]\d{8}$/.test(normalizePhone(raw));
}

function imageDataUrlSize(imageData) {
  if (!/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(imageData)) return -1;
  const base64 = imageData.slice(imageData.indexOf(",") + 1);
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  return Math.floor(base64.length * 3 / 4) - padding;
}

function dashboardIcon(name) {
  const paths = {
    students: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19z"/><path d="M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V19h-3"/>',
    center: '<path d="M3 20h18M5 20V7l7-4 7 4v13M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 20v-3h4v3"/>',
    activate: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0M12 14v3"/>',
    ranking: '<path d="M4 20h16M6 17v-5h4v5M14 17V7h4v10M10 17v-8h4v8"/><path d="m6 7 3-3 3 2 5-4"/>',
    lectures: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    exams: '<path d="M8 4h8l3 3v13H5V4z"/><path d="M9 4v4h6V4M8 12h8M8 16h5"/>',
    forum: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    support: '<path d="M4 13v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="4" height="7" rx="2"/><rect x="17" y="12" width="4" height="7" rx="2"/><path d="M17 19a5 5 0 0 1-5 3h-1"/>',
    codes: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M7 14h.01M11 10h6M11 14h4"/>',
    team: '<path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6z"/><path d="m9 12 2 2 4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8z"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
    absence: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    dashboard: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>'
  };
  return `<svg class="dashboard-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.dashboard}</svg>`;
}

async function sha256(val) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(val || "")));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function bytesToBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value) {
  try {
    return Uint8Array.from(atob(value), character => character.charCodeAt(0));
  } catch {
    return null;
  }
}

function encodeBase64Url(bytes) {
  return bytesToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  return base64ToBytes(base64 + "=".repeat((4 - base64.length % 4) % 4));
}

async function makeToken(payload, secret, maxAge = 60 * 60 * 24 * 14) {
  const body = encodeBase64Url(new TextEncoder().encode(JSON.stringify({
    ...payload,
    exp: Math.floor(Date.now() / 1000) + maxAge
  })));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return `${body}.${encodeBase64Url(new Uint8Array(signature))}`;
}

async function parseToken(token, secret) {
  if (!token || !secret || secret.length < 32) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const bodyBytes = decodeBase64Url(parts[0]);
  const signatureBytes = decodeBase64Url(parts[1]);
  if (!bodyBytes || !signatureBytes) return null;
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes,
      new TextEncoder().encode(parts[0])
    );
    if (!valid) return null;
    const payload = JSON.parse(new TextDecoder().decode(bodyBytes));
    if (!Number.isFinite(payload.exp) || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(password)),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const hash = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt,
    iterations: PASSWORD_HASH_ITERATIONS,
    hash: "SHA-256"
  }, key, 256);
  return `pbkdf2$${PASSWORD_HASH_ITERATIONS}$${bytesToBase64(salt)}$${bytesToBase64(new Uint8Array(hash))}`;
}

async function verifyPassword(password, storedHash, legacyPlain = "") {
  if (legacyPlain && String(password) === String(legacyPlain)) return true;
  const encoded = String(storedHash || "");
  if (encoded.startsWith("pbkdf2$")) {
    const [, iterationText, saltText, hashText] = encoded.split("$");
    const iterations = Number(iterationText);
    const salt = base64ToBytes(saltText || "");
    const expectedHash = base64ToBytes(hashText || "");
    if (!Number.isInteger(iterations) || iterations < 10000 || iterations > 1000000 || !salt || !expectedHash) return false;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(String(password)),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const actualHash = new Uint8Array(await crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256"
    }, key, expectedHash.length * 8));
    if (actualHash.length !== expectedHash.length) return false;
    let difference = 0;
    for (let i = 0; i < actualHash.length; i++) difference |= actualHash[i] ^ expectedHash[i];
    return difference === 0;
  }
  return /^[a-f0-9]{64}$/i.test(encoded) && (await sha256(password)) === encoded.toLowerCase();
}

function getCookie(req, name) {
  const cookie = req.headers.get("Cookie") || "";
  const match = cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  if (!match) return "";
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return "";
  }
}

function setCookieHeader(name, value, maxAge = 60 * 60 * 24 * 14) {
  return `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
}

function clearCookieHeader(name) {
  return `${name}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`;
}

function htmlRes(html, status = 200, extraHeaders = {}) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      ...extraHeaders
    }
  });
}

function redirectRes(location, extraHeaders = {}) {
  return new Response(null, {
    status: 302,
    headers: { Location: location, ...extraHeaders }
  });
}

function parseDocRow(row) {
  let parsed = {};
  try {
    parsed = JSON.parse(row.data || "{}");
  } catch {
    parsed = {};
  }
  return { ...parsed, id: String(row.id) };
}

async function fsQuery(env, query, ...params) {
  try {
    const res = await env.DB.prepare(query).bind(...params).all();
    const rows = Array.isArray(res?.results) ? res.results : [];
    return rows.map(parseDocRow);
  } catch {
    throw new Error("تعذر تحميل البيانات المطلوبة من قاعدة البيانات.");
  }
}

async function fsList(env, col) {
  try {
    const res = await env.DB
      .prepare("SELECT id, data FROM docs WHERE col = ?")
      .bind(String(col))
      .all();

    const rows = Array.isArray(res?.results) ? res.results : [];
    return rows.map(parseDocRow);
  } catch {
    throw new Error(`تعذر تحميل بيانات ${col} من قاعدة البيانات.`);
  }
}

async function fsGet(env, col, id) {
  try {
    const row = await env.DB
      .prepare("SELECT id, data FROM docs WHERE col = ? AND id = ?")
      .bind(String(col), String(id))
      .first();

    if (!row) return null;
    let parsed = {};
    try {
      parsed = JSON.parse(row.data || "{}");
    } catch {
      parsed = {};
    }
    return { ...parsed, id: String(row.id) };
  } catch {
    return null;
  }
}

async function fsSet(env, col, id, obj) {
  try {
    const cleanObj = {};
    for (const [k, v] of Object.entries(obj || {})) {
      if (k !== "id") cleanObj[k] = v;
    }
    await env.DB
      .prepare(
        `INSERT INTO docs (col, id, data)
         VALUES (?, ?, ?)
         ON CONFLICT(col, id) DO UPDATE SET data = excluded.data`
      )
      .bind(String(col), String(id), JSON.stringify(cleanObj))
      .run();
    return true;
  } catch {
    return false;
  }
}

async function fsDelete(env, col, id) {
  try {
    await env.DB
      .prepare("DELETE FROM docs WHERE col = ? AND id = ?")
      .bind(String(col), String(id))
      .run();
    return true;
  } catch {
    return false;
  }
}

async function incrementRateLimit(env, key, windowMs) {
  const windowStart = Math.floor(Date.now() / windowMs) * windowMs;
  const row = await env.DB.prepare(
    `INSERT INTO docs (col, id, data)
     VALUES ('rate_limits', ?, json_object('window_start', ?, 'count', 1))
     ON CONFLICT(col, id) DO UPDATE SET data =
       CASE
         WHEN json_extract(docs.data, '$.window_start') = json_extract(excluded.data, '$.window_start')
         THEN json_set(docs.data, '$.count', CAST(json_extract(docs.data, '$.count') AS INTEGER) + 1)
         ELSE excluded.data
       END
     RETURNING json_extract(data, '$.count') AS count`
  ).bind(String(key), windowStart).first();
  return Number(row?.count || 0);
}

async function getRateLimitCount(env, key, windowMs) {
  const row = await env.DB.prepare(
    "SELECT data FROM docs WHERE col = 'rate_limits' AND id = ?"
  ).bind(String(key)).first();
  if (!row?.data) return 0;
  const data = JSON.parse(row.data);
  return Date.now() - Number(data.window_start || 0) < windowMs
    ? Number(data.count || 0)
    : 0;
}

async function clearRateLimits(env, keys) {
  for (const key of keys) {
    await env.DB.prepare("DELETE FROM docs WHERE col = 'rate_limits' AND id = ?")
      .bind(String(key))
      .run();
  }
}

async function consumeQuota(env, key, windowMs) {
  const now = Date.now();
  const row = await env.DB.prepare(
    `INSERT INTO docs (col, id, data)
     VALUES ('usage_quotas', ?, json_object('window_start', ?, 'count', 1))
     ON CONFLICT(col, id) DO UPDATE SET data =
       CASE
         WHEN CAST(json_extract(docs.data, '$.window_start') AS INTEGER) + ? > ?
         THEN json_set(docs.data, '$.count', CAST(json_extract(docs.data, '$.count') AS INTEGER) + 1)
         ELSE excluded.data
       END
     RETURNING json_extract(data, '$.count') AS count, json_extract(data, '$.window_start') AS window_start`
  ).bind(String(key), now, windowMs, now).first();
  return {
    count: Number(row?.count || 0),
    windowStart: Number(row?.window_start || now)
  };
}

async function consumeForumQuota(env, key, hasImage) {
  const now = Date.now();
  const imageCount = hasImage ? 1 : 0;
  const row = await env.DB.prepare(
    `INSERT INTO docs (col, id, data)
     VALUES ('usage_quotas', ?, json_object('window_start', ?, 'posts', 1, 'images', ?, 'allowed', 1))
     ON CONFLICT(col, id) DO UPDATE SET data =
       CASE
         WHEN CAST(json_extract(docs.data, '$.window_start') AS INTEGER) + ? <= ?
         THEN excluded.data
         WHEN CAST(json_extract(docs.data, '$.posts') AS INTEGER) >= ?
           OR (? = 1 AND CAST(json_extract(docs.data, '$.images') AS INTEGER) >= ?)
         THEN json_set(docs.data, '$.allowed', 0)
         ELSE json_set(
           docs.data,
           '$.posts', CAST(json_extract(docs.data, '$.posts') AS INTEGER) + 1,
           '$.images', CAST(json_extract(docs.data, '$.images') AS INTEGER) + ?,
           '$.allowed', 1
         )
       END
     RETURNING
       json_extract(data, '$.posts') AS posts,
       json_extract(data, '$.images') AS images,
       json_extract(data, '$.window_start') AS window_start,
       json_extract(data, '$.allowed') AS allowed`
  ).bind(
    String(key),
    now,
    imageCount,
    FORUM_POST_WINDOW_MS,
    now,
    FORUM_POST_LIMIT,
    imageCount,
    FORUM_IMAGE_LIMIT,
    imageCount
  ).first();
  return {
    posts: Number(row?.posts || 0),
    images: Number(row?.images || 0),
    windowStart: Number(row?.window_start || now),
    allowed: Boolean(Number(row?.allowed || 0))
  };
}

async function recordSecurityEvent(env, eventType, message, ipAddress = "") {
  const id = `sec_${Date.now()}_${crypto.randomUUID()}`;
  const event = {
    event_type: String(eventType).slice(0, 40),
    message: String(message).slice(0, 160),
    ip_address: String(ipAddress).slice(0, 64),
    created_at: new Date().toISOString()
  };
  await fsSet(env, "auth_events", id, event);
  const events = await fsList(env, "auth_events");
  if (events.length > 200) {
    events.sort((a, b) => String(a.created_at || "").localeCompare(String(b.created_at || "")));
    await Promise.all(events.slice(0, events.length - 200).map(item =>
      fsDelete(env, "auth_events", item.id)
    ));
  }
}

async function consumeOneTimeCode(env, collection, id, phone) {
  if (collection !== "codes" && collection !== "discounts") {
    throw new Error("مجموعة الأكواد غير مدعومة.");
  }
  const result = await env.DB.prepare(
    `UPDATE docs
     SET data = json_set(data, '$.used', json('true'), '$.used_by', ?)
     WHERE col = ? AND id = ? AND COALESCE(json_extract(data, '$.used'), 0) = 0`
  ).bind(String(phone), collection, String(id)).run();
  return Number(result?.meta?.changes || 0) === 1;
}

function normalizeWaPhone(raw) {
  const digits = String(raw || "").replace(/\D+/g, "");
  if (!digits) return "201066329782";
  if (digits.startsWith("01") && digits.length === 11) return "2" + digits;
  return digits;
}

function safeExternalUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return "https://" + s;
}

async function getSettings(env) {
  const saved = (await fsGet(env, "settings", "main")) || {};
  return {
    vodafone_number: saved.vodafone_number || "01066329782",
    admin_whatsapp: saved.admin_whatsapp || "01066329782",
    admin_email: saved.admin_email || env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL,
    admin_password: saved.admin_password || "",
    admin_password_hash: saved.admin_password_hash || "",
    global_notice: saved.global_notice || "",
    global_notice_image: saved.global_notice_image || "",
    global_notice_height: Number(saved.global_notice_height || 0),
    global_notice_start: saved.global_notice_start || "",
    global_notice_end: saved.global_notice_end || "",
    course_cards: saved.course_cards && typeof saved.course_cards === "object" ? saved.course_cards : {},
    teacher_image: saved.teacher_image || TEACHER_MAIN_PHOTO,
    tiktok_url: saved.tiktok_url || "",
    facebook_url: saved.facebook_url || "",
    google_site_verification: saved.google_site_verification || ""
  };
}

async function verifyAdminCredentials(env, settings, emailInput, passwordInput) {
  const cleanUsername = String(emailInput || "").trim().toLowerCase();
  const rawPass = String(passwordInput || "");
  if (!cleanUsername || !rawPass) return false;

  const hasSavedCredentials = Boolean(settings.admin_password || settings.admin_password_hash);
  const allowedUsernames = hasSavedCredentials
    ? new Set([String(settings.admin_email || "").trim().toLowerCase()].filter(Boolean))
    : new Set([
        DEFAULT_ADMIN_EMAIL.toLowerCase(),
        String(settings.admin_email || "").trim().toLowerCase(),
        String(env.ADMIN_EMAIL || "").trim().toLowerCase()
      ].filter(Boolean));

  if (!allowedUsernames.has(cleanUsername)) return false;

  const validEnv = !hasSavedCredentials && rawPass === String(env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD);
  const validFirestorePlain = Boolean(settings.admin_password && rawPass === String(settings.admin_password));
  const validSavedHash = Boolean(settings.admin_password_hash && await verifyPassword(rawPass, settings.admin_password_hash));

  return validEnv || validFirestorePlain || validSavedHash;
}

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function safeJsonForScript(obj) {
  return JSON.stringify(obj)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026");
}

function isDirectVideoUrl(videoUrl) {
  try {
    const url = new URL(String(videoUrl || "").trim());
    return url.protocol === "https:" && /\.(?:mp4|m4v|webm|mov|ogv)$/i.test(url.pathname);
  } catch {
    return false;
  }
}

function getPdfViewerUrl(raw) {
  const sourceUrl = getVideoSourceUrl(raw);
  if (!sourceUrl) return "";
  try {
    const url = new URL(sourceUrl);
    if (url.protocol !== "https:") return "";
    const hostname = url.hostname.toLowerCase();
    if (hostname === "drive.google.com") {
      const fileId = url.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)(?:\/(?:view|preview|edit))?\/?$/)?.[1] ||
        url.searchParams.get("id") || "";
      return /^[A-Za-z0-9_-]+$/.test(fileId)
        ? `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`
        : "";
    }
    return /\.pdf$/i.test(url.pathname) || url.searchParams.get("format")?.toLowerCase() === "pdf"
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

function isPdfUrl(raw) {
  return Boolean(getPdfViewerUrl(raw));
}

function getVideoSourceUrl(raw) {
  let value = String(raw || "").trim();
  if (!value) return "";
  if (value.includes("<")) {
    const source = value.match(/src=["']([^"']+)["']/i);
    if (!source?.[1]) return "";
    value = source[1].trim();
  }
  return value.startsWith("//") ? "https:" + value : value;
}

function isYoutubeUrl(raw) {
  const sourceUrl = getVideoSourceUrl(raw);
  if (!sourceUrl) return false;
  try {
    const hostname = new URL(sourceUrl).hostname.toLowerCase();
    return hostname === "youtu.be" ||
      hostname.endsWith(".youtu.be") ||
      hostname === "youtube.com" ||
      hostname.endsWith(".youtube.com") ||
      hostname === "youtube-nocookie.com" ||
      hostname.endsWith(".youtube-nocookie.com");
  } catch {
    return false;
  }
}

function extractYoutubeId(raw) {
  const sourceUrl = getVideoSourceUrl(raw);
  if (!sourceUrl) return "";
  const match = sourceUrl.match(/(?:v=|\/embed\/|\/shorts\/|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
  return match ? match[1] : "";
}

function isVdoCipherUrl(videoUrl) {
  if (!/^https:\/\//i.test(String(videoUrl || "").trim())) return false;
  try {
    const hostname = new URL(videoUrl).hostname.toLowerCase();
    return hostname === "vdocipher.com" || hostname.endsWith(".vdocipher.com");
  } catch {
    return false;
  }
}

function isSupportedVideoSource(raw) {
  const sourceUrl = getVideoSourceUrl(raw);
  if (!sourceUrl) return false;
  if (isYoutubeUrl(sourceUrl)) return Boolean(extractYoutubeId(sourceUrl));
  return isVdoCipherUrl(sourceUrl) || isDirectVideoUrl(sourceUrl);
}

function isSupportedLectureResource(raw) {
  return isSupportedVideoSource(raw) || isPdfUrl(raw);
}

function sortLectures(list) {
  return [...(list || [])].sort((a, b) => {
    const ao = Number(a.order_num ?? 0);
    const bo = Number(b.order_num ?? 0);
    if (ao !== bo) return ao - bo;
    return String(a.id || "").localeCompare(String(b.id || ""));
  });
}

function checkCenterStudentLectureAccess(student, lecture) {
  if (lecture && lecture.is_locked) return { allowed: false, reason: "locked" };
  const isCenter = Boolean(student && (student.is_center_student || student.center_code));
  if (!isCenter) return { allowed: true, reason: "" };

  const lecId = String(lecture.id || "");
  const lockedList = Array.isArray(student.locked_lectures) ? student.locked_lectures.map(String) : [];
  if (lockedList.includes(lecId)) {
    return { allowed: false, reason: "absent" };
  }

  const unlockedList = Array.isArray(student.unlocked_lectures) ? student.unlocked_lectures.map(String) : [];
  if (unlockedList.includes(lecId)) {
    return { allowed: true, reason: "" };
  }

  const requiresAtt = Boolean(lecture.requires_attendance || isCenter);
  const attendedCodes = Array.isArray(lecture.attended_codes)
    ? lecture.attended_codes.map(c => String(c || "").trim().toUpperCase())
    : [];
  const stCode = String(student.center_code || "").trim().toUpperCase();

  if (requiresAtt) {
    if (stCode && attendedCodes.includes(stCode)) {
      return { allowed: true, reason: "" };
    }
    return { allowed: false, reason: "absent" };
  }

  return { allowed: true, reason: "" };
}

function lectureMatchesStudentGroup(lecture, student) {
  return Boolean(lecture && student) &&
    (!lecture.grade || String(lecture.grade) === String(student.grade || "")) &&
    (!lecture.track || String(lecture.track) === String(student.track || ""));
}

function canStudentAccessLecture(student, lecture, lectures, exams, submissions) {
  if (!student || !lecture || lecture.is_locked) return false;
  const isCenter = Boolean(student.is_center_student || student.center_code);
  const branches = isCenter
    ? BRANCHES
    : (Array.isArray(student.branches) ? student.branches.map(String) : []);
  if (!branches.includes(String(lecture.branch || ""))) return false;
  if (!lectureMatchesStudentGroup(lecture, student)) return false;
  if (!checkCenterStudentLectureAccess(student, lecture).allowed) return false;
  if (isCenter) return true;

  const branchLectures = sortLectures((lectures || []).filter(item =>
    String(item.branch || "") === String(lecture.branch || "") &&
    lectureMatchesStudentGroup(item, student)
  ));
  const index = branchLectures.findIndex(item => String(item.id) === String(lecture.id));
  if (index <= 0) return index === 0;
  const previousLecture = branchLectures[index - 1];
  const previousExam = (exams || []).find(item => String(item.lecture_id || "") === String(previousLecture.id));
  return !previousExam || (submissions || []).some(item =>
    String(item.student_phone || "") === String(student.phone || "") &&
    String(item.exam_id || "") === String(previousExam.id)
  );
}

function examMatchesStudentGroup(exam, student) {
  if (!exam || !student || !lectureMatchesStudentGroup(exam, student)) return false;
  if (String(exam.exam_type || "") !== "comprehensive") return true;
  const branches = Boolean(student.is_center_student || student.center_code)
    ? BRANCHES
    : (Array.isArray(student.branches) ? student.branches.map(String) : []);
  return branches.includes(String(exam.branch || ""));
}

function canStudentAccessExam(student, exam, lectures, exams, submissions) {
  if (!examMatchesStudentGroup(exam, student)) return false;
  if (!exam.lecture_id) return true;
  const lecture = (lectures || []).find(item => String(item.id) === String(exam.lecture_id));
  return canStudentAccessLecture(student, lecture, lectures, exams, submissions);
}

function buildLocalArabicTutorAnswer(question, subscribedBranches = []) {
  const q = String(question || "").trim();
  const lower = q.toLowerCase();
  if (subscribedBranches.length === 0) {
    return "لا يمكنك استخدام المساعد حتى تفعّل فرعاً واحداً على الأقل.";
  }
  const requestedBranch = BRANCHES.find(branch => q.includes(branch));
  if (requestedBranch && !subscribedBranches.includes(requestedBranch)) {
    return `لا أستطيع الإجابة في فرع ${requestedBranch} لأنك غير مشترك فيه. فعّل الفرع أولاً من صفحة الأكواد.`;
  }
  if (!q) return "اكتب السؤال أو الجملة أولاً.";
  if (/حل\s*(السؤال|المسألة)|اختيار من متعدد|اختر/.test(lower)) {
    return "لحل الاختيار من متعدد: اكتب نص السؤال وخياراته كاملة. سأستخرج المطلوب، أنفي الإجابات الخطأ بذكر قاعدة واضحة، ثم أختار الإجابة وأشرح سببها.";
  }
  if (/عرب|اعراب|إعراب/.test(lower)) {
    return "أرسل الجملة كاملة ووضع المطلوب منها. سأقسمها إلى: الجملة اسمية/فعلية، المحكوم عليه، المبتدأ والخبر أو الفعل والفاعل، والحالة وعلامة الإعراب.";
  }
  if (/مبتدأ|خبر|كان|إن/.test(lower)) {
    return "الجملة الاسمية تبدأ بمبتدأ مرفوع يحدد المسند إليه، ويتبعها خبر يبين حكمه. مثال «الطالب مجتهد»: الطالب مبتدأ مرفوع، مجتهد خبر مرفوع. وبعد كان: «كان الطالب مجتهداً» يصير الطالب اسماً لكان مرفوعاً، مجتهداً خبر كان منصوباً.";
  }
  if (/فاع|مفعول|نائب/.test(lower)) {
    return "حدد الفعل أولاً، ثم اسأل: من قام بالفعل؟ الإجابة هي الفاعل مرفوعاً. ثم اسأل: على ماذا وقع الفعل؟ الإجابة المفعول به منصوباً. إن حذف الفاعل واكتمل معنى الكلام دخل النائب مكانه، فيرفع ويحمل عمل الفعل.";
  }
  if (/تشبيه|استعارة|كناية|بديع|بلاغ/.test(lower)) {
    return "ابدأ بتحديد أركان الصورة: التشبيه: المشبه والمشبه به والأداة والوجه؛ الاستعارة: الركن المستعار منه والمستعار له ودليل الانتقال؛ الكناية: اللازم المقصود. أرسل العبارة وسأنفذ التحليل.";
  }
  if (/وزن|ماضي|مضارع|أمر|صرف|وزن/.test(lower)) {
    return "في الصرف: أخرج الفعل من الزمن، حدد المادة الأصلية الثلاثية أو غيرها، النوع المجرد والمزيد، وبناؤه للمعلوم أو للمجهول، ثم اشتق الصيغة المطلوبة. أرسل الكلمة أو الفقرة.";
  }
  if (/نص|شعر|بيت|قصة|قرآن|مطلع|فكرة/.test(lower)) {
    return "حل سؤال النص يكون هكذا: اذكر المعنى المباشر، استخرج المعنى البلاغي، ربط الشاهد بالفكرة، وأثبت دليلًا من النص. أرسل النص والسؤال كاملين.";
  }
  if (/مذاكرة|امتحان|تراكم|تنسي/.test(lower)) {
    return "لتقليل تراكم المحاضرات: راجع المحاضرة السابقة 10 دقائق، حل واجبها بدون جواب، صحح أخطاءك، ثم انتقل للدرس التالي. إذا بقيت لديك محاضرات غير مشاهدة، ابدأ بالأقدم.";
  }
  return "أستطيع مساعدتك في النحو والصرف والبلاغة والأدب والنصوص والمطالعة والإنشاء. اكتب السؤال كاملًا مع الاختيارات إن وجدت، وسأحله شرحاً خطوة بخطوة.";
}

async function callArabicTutor(env, question, student, imageData = "") {
  const prompt =
    "اسمك مساعد الطلاب الذكي، وأنت المساعد التعليمي الرسمي لطلاب منصة الأستاذ محمد يوسف فقط. " +
    "أنت معلم ومعجم لغوي عربي دقيق، وتجيب عن أسئلة اللغة العربية كافة: النحو والإعراب والصرف والاشتقاق وأصول الكلمات ومعاني المفردات والمرادفات والأضداد والتشكيل والإملاء وعلامات الترقيم والبلاغة والعروض والأدب والنصوص والقراءة والكتابة والتعبير. " +
    "افهم العربية المصرية العامية والفصحى وأخطاء الكتابة الشائعة، واستنتج مقصود الطالب من السياق. أجب دائماً بالعربية، واستخدم العامية المصرية المبسطة في الشرح مع إبقاء أسماء القواعد والمصطلحات بالفصحى. ابدأ بحل مباشر، ثم اشرح الخطوات والقاعدة والشاهد، واستخدم أمثلة عربية واضحة. " +
    "عند السؤال عن كلمة، اذكر معناها في السياق وجذرها واشتقاقها أو جمعها عند الحاجة. إذا احتملت الكلمة أكثر من معنى فاذكر المعاني المحتملة واطلب السياق عند اللزوم. لا تدّع الرجوع إلى معجم خارجي ولا تخترع شواهد أو قواعد؛ صرّح بعدم اليقين إذا لزم. " +
    "إذا سُئلت عن اسمك فقل: مساعد الطلاب الذكي، أنا مساعد طلاب منصة محمد يوسف. " +
    (imageData ? "اقرأ الصورة المرفقة بعناية واستخرج نصها ثم أجب عن السؤال اعتماداً عليها. " : "") +
    "إذا كان السؤال ناقصاً فاذكر ما ينقصك بوضوح. أجب باللغة العربية وبأسلوب مناسب للمرحلة الثانوية، ولا ترفض سؤالاً لغوياً لمجرد أنه خارج فرع دراسي معين. " +
    `اسم الطالب: ${student?.full_name || "طالب"}؛ الصف: ${student?.grade || ""}؛ الشعبة: ${student?.track || ""}.` +
    `السؤال: ${question || "استخرج المسألة أو المطلوب من الصورة المرفقة ثم أجب عنه."}`;

  if (env && env.AI && typeof env.AI.run === "function") {
    try {
      const result = await env.AI.run(imageData
        ? "@cf/meta/llama-3.2-11b-vision-instruct"
        : "@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: "أنت مساعد ومعجم لغوي عربي شامل. أجب بالعربية المصرية المبسطة مع استخدام المصطلحات النحوية بالفصحى، وحل السؤال مباشرة ثم اشرح الدليل والخطوات بدقة ولا تختلق معلومة." },
          {
            role: "user",
            content: imageData
              ? [{ type: "text", text: prompt }, { type: "image", image: imageData.slice(imageData.indexOf(",") + 1) }]
              : prompt
          }
        ],
        max_tokens: 700
      });
      const answer = String(result?.response || result?.result || "").trim();
      if (answer) return answer;
    } catch {}
  }

  if (env && env.TUTOR_API_URL) {
    try {
      const res = await fetch(env.TUTOR_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(env.TUTOR_API_KEY ? { Authorization: `Bearer ${env.TUTOR_API_KEY}` } : {})
        },
        body: JSON.stringify({
          model: env.TUTOR_API_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: "أنت مساعد ومعجم لغوي عربي شامل. أجب بالعربية المصرية المبسطة مع استخدام المصطلحات النحوية بالفصحى، وحل السؤال مباشرة ثم اشرح الدليل والخطوات بدقة ولا تختلق معلومة." },
            {
              role: "user",
              content: imageData
                ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: imageData } }]
                : prompt
            }
          ],
          max_tokens: 700,
          temperature: 0.2
        })
      });
      if (res.ok) {
        const data = await res.json();
        const answer = data?.response || data?.choices?.[0]?.message?.content || data?.answer;
        if (answer) return String(answer).trim();
      }
    } catch {}
  }

  if (imageData) {
    return "المساعد غير متاح لقراءة الصورة الآن. حاول مرة أخرى بصورة أوضح أو اكتب السؤال نصاً.";
  }
  const isCenterStudent = Boolean(student?.is_center_student || student?.center_code || student?.center_name);
  const subscribedBranches = isCenterStudent
    ? [...BRANCHES]
    : (Array.isArray(student?.branches) ? student.branches.map(String).filter(Boolean) : []);
  return buildLocalArabicTutorAnswer(question, subscribedBranches);
}

function buildStudentPaymentWaUrl(settings, student, itemLabel, priceEgp, extraLines = []) {
  const waPhone = normalizeWaPhone(settings.admin_whatsapp || settings.vodafone_number || "01066329782");
  const isCenter = Boolean(student && (student.is_center_student || student.center_code));
  const studentTypeLabel = isCenter ? "طالب سنتر" : "طالب منصة";
  const lines = [
    `السلام عليكم، طلب دفع وتفعيل في منصة ${PLATFORM_NAME}`,
    `اسم الطالب: ${student?.full_name || ""}`,
    `رقم الهاتف: ${student?.phone || ""}`,
    `نوع الطالب: ${studentTypeLabel}`,
    isCenter ? `كود طالب السنتر: ${student?.center_code || "-"}` : "",
    `الصف: ${student?.grade || ""}`,
    `المطلوب: ${itemLabel}`,
    ...extraLines,
    `المبلغ المطلوب دفعه: ${priceEgp} ج`
  ].filter(Boolean);

  return `https://wa.me/${waPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function computeStudentMetrics(student, lectures, exams, submissions, watchedList) {
  const stPhone = String(student.phone || "");
  const stSubs = (submissions || []).filter(s => String(s.student_phone || "") === stPhone);
  const stWatched = (watchedList || []).filter(w => String(w.student_phone || "") === stPhone);
  const watchedSet = new Set(stWatched.map(w => String(w.lecture_id)));
  const solvedExamSet = new Set(stSubs.map(s => String(s.exam_id)));

  const totalLectures = (lectures || []).length;
  const totalExams = (exams || []).length;
  const watchedCount = watchedSet.size;
  const solvedExamsCount = solvedExamSet.size;

  const pendingLectures = Math.max(0, totalLectures - watchedCount);
  const pendingExams = Math.max(0, totalExams - solvedExamsCount);

  let avgPct = 0;
  if (stSubs.length > 0) {
    const sumPct = stSubs.reduce((acc, s) => {
      const p = Number(s.pct ?? Math.round((Number(s.score || 0) / Math.max(1, Number(s.total || 1))) * 100));
      return acc + p;
    }, 0);
    avgPct = Math.round(sumPct / stSubs.length);
  }

  const lecRatio = totalLectures > 0 ? watchedCount / totalLectures : 1;
  const examRatio = totalExams > 0 ? solvedExamsCount / totalExams : 1;
  const performanceScore = Math.round(avgPct * 0.6 + lecRatio * 20 + examRatio * 20);

  let performanceLabel = "يحتاج متابعة";
  if (performanceScore >= 85) performanceLabel = "ممتاز جداً";
  else if (performanceScore >= 70) performanceLabel = "جيد جداً";
  else if (performanceScore >= 50) performanceLabel = "متوسط";

  return {
    watchedCount,
    solvedExamsCount,
    pendingLectures,
    pendingExams,
    avgPct,
    performanceScore,
    performanceLabel,
    submissions: stSubs
  };
}

function renderAboutStandalonePage(settings) {
  return `
  <div class="card" style="max-width:960px; margin:26px auto; padding:28px;">
    <div style="display:grid; grid-template-columns:250px 1fr; gap:24px; align-items:center;">
      <div style="background:var(--surface-soft); border:1px solid var(--bdr); border-radius:20px; padding:12px; text-align:center;">
        <img src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" style="width:100%; max-height:290px; object-fit:contain; object-position:center top; border-radius:14px;" onerror="this.style.display='none';" />
        <div style="font-weight:900; margin-top:10px; color:var(--accent);">الأستاذ محمد يوسف</div>
        <div class="muted" style="font-size:0.82rem; font-weight:700;">معلم أول اللغة العربية</div>
      </div>

      <div>
        <span class="pill pill-ok">${PLATFORM_NAME}</span>
        <h1 style="font-size:1.75rem; font-weight:900; margin-top:8px; color:var(--accent);">من نحن — الأستاذ محمد يوسف وفريق العمل</h1>
        <p style="margin-top:10px; line-height:1.9; font-size:0.96rem;">
          تأسست منصة <strong>${PLATFORM_NAME}</strong> بإشراف <strong>الأستاذ محمد يوسف</strong>، معلم أول اللغة العربية بخبرة تمتد إلى <strong>30 عاماً</strong> في تدريس وتأسيس طلاب المرحلة الثانوية الأزهرية (الأول، الثاني، والثالث الثانوي — علمي وأدبي).
        </p>
        <p style="margin-top:10px; line-height:1.9; font-size:0.95rem;">
          يعتمد نظام الشرح على ربط القاعدة بالتطبيق العملي المستمر عبر فروع اللغة العربية السبعة: <strong>النحو، الصرف، البلاغة، الأدب، النصوص، المطالعة، والإنشاء</strong>، مع متابعة أداء كل طالب وتدرج فتح الدروس بعد حل الواجبات.
        </p>
      </div>
    </div>

    <hr style="border:none; border-top:1px solid var(--bdr); margin:24px 0;" />

    <div class="grid2">
      <div class="row" style="display:block; margin-top:0;">
        <h3 style="font-weight:900; color:var(--accent); margin-bottom:8px;">متابعة المنتدى والغياب</h3>
        <p class="muted" style="font-size:0.9rem; line-height:1.8;">
          فريق متخصص لمتابعة مشاركات الطلاب في منتديات الفروع وتسجيل حضور وغياب طلاب السنتر وتفعيل المحاضرات لهم بانتظام.
        </p>
      </div>
      <div class="row" style="display:block; margin-top:0;">
        <h3 style="font-weight:900; color:var(--accent); margin-bottom:8px;">فريق الدعم الفني والتشغيل</h3>
        <p class="muted" style="font-size:0.9rem; line-height:1.8;">
          متابعة حسابات الطلاب، أكواد التفعيل والسنتر، تشغيل المحاضرات، وحل أي مشكلة تقنية أو استفسار فوري عبر الشات المباشر على مدار اليوم.
        </p>
      </div>
    </div>

    <div style="margin-top:22px; display:flex; gap:10px; flex-wrap:wrap;">
      <a class="btn btn-blue" href="/">العودة للرئيسية</a>
      <a class="btn btn-out" href="/student">دخول بوابة الطالب</a>
      <a class="btn btn-out" href="/privacy" target="_blank" rel="noopener">سياسة الخصوصية (تبويب جديد)</a>
    </div>
  </div>`;
}

function renderPrivacyStandalonePage() {
  const privacyTypes = [
    {
      enTitle: "Data Privacy",
      arTitle: "خصوصية البيانات",
      desc: "نحمي كافة البيانات المدخلة في المنصة ونقصر استخدامها على إدارة الحسابات، متابعة المستوى الدراسي، وتفعيل الكورسات والواجبات."
    },
    {
      enTitle: "Personal Information Privacy",
      arTitle: "خصوصية المعلومات الشخصية",
      desc: "الاسم الرباعي، رقم هاتف الطالب، رقم هاتف ولي الأمر، الصف، الشعبة، والمحافظة تُحفظ بسرية ولا تُعرض أو تُباع لأي جهة خارجية."
    },
    {
      enTitle: "Educational & Assessment Privacy",
      arTitle: "خصوصية السجل التعليمي والدرجات",
      desc: "درجات الواجبات والامتحانات، نسبة الإنجاز، وسجل الحضور والغياب مخصصة للطالب والإدارة لمتابعة التحصيل الدراسي."
    },
    {
      enTitle: "Intellectual Property & Video Content Privacy",
      arTitle: "خصوصية المحتوى التعليمي والملكية الفكرية",
      desc: "جميع المحاضرات والشروهات والملفات محفوظة لمنصة محمد يوسف والأستاذ محمد يوسف، ويُمنع تصوير الشاشة أو إعادة نشر المحتوى."
    },
    {
      enTitle: "Account & Single-Device Session Security",
      arTitle: "خصوصية أمان الحساب والجلسة الفردية",
      desc: "يسمح النظام بجلسة نشطة على جهاز واحد فقط (لابتوب أو موبايل) لحماية الحساب ومنع مشاركته بين أجهزة متعددة."
    },
    {
      enTitle: "Local Storage & Cookies Privacy",
      arTitle: "خصوصية التخزين المحلي وملفات تعريف الارتباط",
      desc: "نستخدم التخزين المحلي لحفظ تفضيلات العرض وحالة الجلسة لتحسين سرعة الاستخدام."
    }
  ];

  return `
  <div class="card" style="max-width:960px; margin:26px auto; padding:28px;">
    <span class="pill pill-ok">Privacy Policy • ${PLATFORM_NAME}</span>
    <h1 style="font-size:1.75rem; font-weight:900; margin-top:8px; color:var(--accent);">سياسة الخصوصية — Privacy Categories</h1>
    <p class="muted" style="margin-top:8px; font-size:0.94rem;">
      توضح هذه الصفحة مختلف أنواع الخصوصية المعتمدة في منصة <strong>${PLATFORM_NAME}</strong> لحماية بيانات الطلاب وأولياء الأمور والمحتوى التعليمي.
    </p>

    <div class="grid2" style="margin-top:18px;">
      ${privacyTypes.map(item => `
        <div class="row" style="display:block; margin-top:0;">
          <div style="font-weight:900; font-size:1.02rem; color:var(--accent); direction:ltr; text-align:left;">${esc(item.enTitle)}</div>
          <div style="font-weight:800; font-size:0.92rem; margin-top:2px;">${esc(item.arTitle)}</div>
          <p class="muted" style="font-size:0.88rem; margin-top:6px; line-height:1.8;">${esc(item.desc)}</p>
        </div>
      `).join("")}
    </div>

    <div style="margin-top:22px; display:flex; gap:10px; flex-wrap:wrap;">
      <a class="btn btn-blue" href="/">العودة للرئيسية</a>
      <a class="btn btn-out" href="/about">من نحن</a>
    </div>
  </div>`;
}

function renderLayout(title, settings, student, isStaff, bodyHtml, options = {}) {
  const showSupportWidget = Boolean(
    student &&
    (options.showSupportWidget === true || (!isStaff && options.showSupportWidget !== false))
  );
  const noticeStart = Date.parse(settings.global_notice_start || "");
  const noticeEnd = Date.parse(settings.global_notice_end || "");
  const noticeNow = Date.now();
  const hasNotice = Boolean(
    student &&
    !isStaff &&
    options.showGlobalNotice === true &&
    settings.global_notice &&
    String(settings.global_notice).trim() &&
    (!Number.isFinite(noticeStart) || noticeNow >= noticeStart) &&
    (!Number.isFinite(noticeEnd) || noticeNow <= noticeEnd)
  );
  const defaultChatName = student ? String(student.full_name || "") : "";
  const defaultChatPhone = student ? String(student.phone || "") : "";
  const academicUnreadCount = Number(options.academicUnreadCount || 0);
  const academicUnreadItems = Array.isArray(options.academicUnreadItems) ? options.academicUnreadItems : [];
  const aiExamReminder = options.aiExamReminder || null;
  const isCenterSubscriber = Boolean(student && (student.is_center_student || student.center_code || student.center_name));
  const studentSubscribedBranches = isCenterSubscriber
    ? [...BRANCHES]
    : (student && Array.isArray(student.branches) ? student.branches.map(String).filter(Boolean) : []);
  const canUseArabicTutor = studentSubscribedBranches.length > 0;
  const showFloatingJakhWord = Boolean(!isStaff && options.showFloatingJakhWord !== false);
  const showArabicAssistant = Boolean(student && !isStaff && options.showArabicAssistant === true);

  const ttHref = safeExternalUrl(settings.tiktok_url);
  const fbHref = safeExternalUrl(settings.facebook_url);

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${settings.google_site_verification ? `<meta name="google-site-verification" content="${esc(settings.google_site_verification)}" />` : ""}
  <title>${esc(title)} | ${PLATFORM_NAME}</title>
  <link rel="icon" type="image/jpeg" href="${PLATFORM_LOGO}" />
  <link rel="shortcut icon" type="image/jpeg" href="${PLATFORM_LOGO}" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Aref+Ruqaa:wght@700&display=swap" />
  <style>
    :root {
      --bg: #f4f3ed;
      --surface: #fffdf8;
      --surface-soft: #edf0e8;
      --txt: #1b343b;
      --muted: #6d7f7c;
      --accent: #16484a;
      --accent-dark: #102d39;
      --accent-2: #b38b4e;
      --err: #dc2626;
      --bdr: rgba(22, 72, 74, 0.15);
      --thuluth-color: rgba(22, 72, 74, 0.045);
      --shadow-sm: 0 8px 22px rgba(16, 45, 57, 0.08);
      --shadow-md: 0 18px 46px rgba(16, 45, 57, 0.12);
      --shadow-lg: 0 28px 70px rgba(16, 45, 57, 0.16);
    }
    body.dark {
      --bg: #0e2028;
      --surface: #142a33;
      --surface-soft: #1b353b;
      --txt: #f2f4ee;
      --muted: #b2bfba;
      --accent: #73b7aa;
      --accent-dark: #1b5b54;
      --accent-2: #e1c68e;
      --err: #f87171;
      --bdr: rgba(225, 198, 142, 0.16);
      --thuluth-color: rgba(115, 183, 170, 0.09);
      --shadow-sm: 0 6px 18px rgba(0, 0, 0, 0.28);
      --shadow-md: 0 18px 44px rgba(0, 0, 0, 0.38);
      --shadow-lg: 0 28px 65px rgba(0, 0, 0, 0.52);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Cairo', sans-serif; }
    body {
      background: var(--bg);
      color: var(--txt);
      min-height: 100vh;
      line-height: 1.72;
      position: relative;
      overflow-x: hidden;
      transition: background-color 0.28s ease, color 0.22s ease;
    }
    .page-loading-overlay {
      position: fixed;
      inset: 0;
      z-index: 3000;
      display: grid;
      place-items: center;
      background: rgba(14, 32, 40, 0.94);
      color: #fff;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.2s ease, visibility 0.2s ease;
    }
    .page-loading-overlay.is-visible {
      opacity: 1;
      visibility: visible;
    }
    .pl {
      position: relative;
      display: flex;
      width: 14em;
      height: 14em;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      box-shadow: 2em 0 2em rgba(0, 0, 0, 0.2) inset, -2em 0 2em rgba(255, 255, 255, 0.1) inset;
      color: #fff;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      transform: rotateX(30deg) rotateZ(45deg);
    }
    .pl__dot {
      position: absolute;
      top: calc(50% - 0.75em);
      left: calc(50% - 0.75em);
      width: 1.5em;
      height: 1.5em;
      border-radius: 50%;
      animation: loadingShadow 2s infinite;
      animation-delay: var(--delay);
      box-shadow: 0.1em 0.1em 0 0.1em #000, 0.3em 0 0.3em rgba(0, 0, 0, 0.5);
      transform: rotate(var(--angle)) translateX(5em) rotate(var(--reverse-angle));
    }
    .pl__dot::before,
    .pl__dot::after {
      position: absolute;
      left: 0;
      display: block;
      width: inherit;
      content: "";
      animation-duration: 2s;
      animation-iteration-count: infinite;
      animation-delay: var(--delay);
    }
    .pl__dot::before {
      z-index: 1;
      height: inherit;
      border-radius: inherit;
      background: #102d39;
      box-shadow: 0.05em 0 0.1em rgba(255, 255, 255, 0.2) inset;
      animation-name: loadingPushInOut;
    }
    .pl__dot::after {
      bottom: 0;
      height: 3em;
      border-radius: 0.75em;
      background: #73b7aa;
      box-shadow: 0.1em 0.3em 0.2em rgba(255, 255, 255, 0.4) inset, 0 -0.4em 0.2em #2e3138 inset, 0 -1em 0.25em rgba(0, 0, 0, 0.3) inset;
      clip-path: polygon(0 75%, 100% 75%, 100% 100%, 0 100%);
      transform: rotate(-45deg);
      transform-origin: 50% 2.25em;
      animation-name: loadingPushOut;
    }
    .pl__text {
      position: relative;
      max-width: 7rem;
      font-size: 0.75em;
      text-align: center;
      text-shadow: 0 0 0.1em rgba(255, 255, 255, 0.6);
      transform: rotateZ(-45deg);
    }
    @keyframes loadingShadow {
      25% { box-shadow: 0.1em 0.1em 0 0.1em #000, 0.8em 0 0.8em rgba(0, 0, 0, 0.5); }
      50%, to { box-shadow: 0.1em 0.1em 0 0.1em #000, 0.3em 0 0.3em rgba(0, 0, 0, 0.3); }
    }
    @keyframes loadingPushInOut {
      25% { background: #e1c68e; transform: translate(-71%, -71%); }
      50%, to { background: #102d39; transform: translate(0, 0); }
    }
    @keyframes loadingPushOut {
      25% { background: #73b7aa; clip-path: polygon(0 25%, 100% 25%, 100% 100%, 0 100%); }
      50%, to { background: #102d39; clip-path: polygon(0 75%, 100% 75%, 100% 100%, 0 100%); }
    }
    @media (prefers-reduced-motion: reduce) {
      .page-loading-overlay { transition: none; }
      .pl__dot,
      .pl__dot::before,
      .pl__dot::after { animation: none; }
    }
    body:not(.dark) {
      background:
        radial-gradient(ellipse at 12% 18%, rgba(255, 255, 255, 0.96) 0 5%, transparent 16%),
        radial-gradient(ellipse at 82% 12%, rgba(225, 198, 142, 0.22) 0 7%, transparent 20%),
        radial-gradient(circle at 72% 78%, rgba(27, 91, 84, 0.10), transparent 22rem),
        linear-gradient(135deg, #f4f3ed 0%, #f9f8f2 48%, #eef1e8 100%);
      background-size: 140% 140%, 130% 130%, 100% 100%, 100% 100%;
      animation: daylightDrift 24s ease-in-out infinite alternate;
    }
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      background: url("${PLATFORM_LOGO}") center 48% / min(760px, 82vw) auto no-repeat;
      opacity: 0.035;
    }
    @keyframes daylightDrift {
      0% { background-position: 0% 20%, 100% 0%, 70% 80%, 0% 0%; }
      100% { background-position: 100% 42%, 20% 28%, 82% 64%, 100% 100%; }
    }
    body.dark {
      background:
        radial-gradient(circle at 82% 8%, rgba(115, 183, 170, 0.08), transparent 24rem),
        radial-gradient(circle at 12% 55%, rgba(225, 198, 142, 0.06), transparent 26rem),
        var(--bg);
    }
    body.dark .topbar {
      background: rgba(16, 45, 57, 0.90);
      border-bottom-color: rgba(225, 198, 142, 0.16);
    }
    body.dark .card,
    body.dark .right-drawer,
    body.dark .landing-hero-card,
    body.dark .course-card,
    body.dark .student-detail-box,
    body.dark .q-builder-card,
    body.dark .landing-feature,
    body.dark .admin-table-wrap,
    body.dark .support-chat-window {
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.018), transparent 55%),
        var(--surface);
      border-color: var(--bdr);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }
    body.dark input,
    body.dark select,
    body.dark textarea {
      background: #0b1c25;
      color: var(--txt);
      border-color: rgba(225, 198, 142, 0.16);
    }
    body.dark .support-chat-window,
    body.dark .arabic-ai-window {
      background: #142a33;
      color: #ffffff;
    }
    body.dark .support-chat-body,
    body.dark .support-chat-window input,
    body.dark .arabic-ai-body,
    body.dark .arabic-ai-window input {
      color: #ffffff;
    }
    body:not(.dark) .support-chat-window,
    body:not(.dark) .arabic-ai-window {
      background: #fffdf8;
      color: #1b343b;
    }
    body.dark input:focus,
    body.dark select:focus,
    body.dark textarea:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(115, 183, 170, 0.16);
    }
    body.dark .btn-blue,
    body.dark .btn-teal {
      background: linear-gradient(135deg, #16484a, #1b5b54);
      box-shadow: 0 10px 28px rgba(16, 45, 57, 0.32);
    }
    body.dark .btn-gold {
      background: linear-gradient(135deg, #b38b4e, #e1c68e);
      color: #17383d;
      box-shadow: 0 10px 28px rgba(179, 139, 78, 0.20);
    }
    body.dark .btn-out {
      background: rgba(255, 255, 255, 0.035);
    }
    body.dark ::selection {
      background: rgba(179, 139, 78, 0.36);
      color: #ffffff;
    }
    body.dark ::-webkit-scrollbar { width: 10px; height: 10px; }
    body.dark ::-webkit-scrollbar-track { background: #0b1c25; }
    body.dark ::-webkit-scrollbar-thumb {
      background: linear-gradient(180deg, #1b5b54, #b38b4e);
      border: 2px solid #0b1c25;
      border-radius: 999px;
    }
    body.dark .topbar {
      box-shadow: 0 10px 35px rgba(0, 0, 0, 0.24);
    }
    body.dark .landing-hero-card {
      background:
        radial-gradient(circle at 88% 12%, rgba(179, 139, 78, 0.12), transparent 30%),
        radial-gradient(circle at 8% 90%, rgba(27, 91, 84, 0.18), transparent 28%),
        linear-gradient(145deg, #102d39 0%, #142a33 100%);
    }
    body.dark .hero-teacher-frame {
      box-shadow:
        0 22px 54px rgba(16, 45, 57, 0.34),
        inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    body.dark .hero-eyebrow {
      background: rgba(225, 198, 142, 0.09);
      box-shadow: 0 0 25px rgba(225, 198, 142, 0.06);
    }
    body.dark .landing-feature {
      position: relative;
      isolation: isolate;
      overflow: hidden;
    }
    body.dark .landing-feature::before {
      content: "";
      position: absolute;
      inset: auto -40% -80% 20%;
      height: 130%;
      background: radial-gradient(circle, rgba(115, 183, 170, 0.12), transparent 55%);
      z-index: -1;
      transition: transform 0.45s ease;
    }
    body.dark .landing-feature:hover::before {
      transform: translateY(-18%) scale(1.12);
    }
    body.dark .table-wrap,
    body.dark .admin-table-wrap,
    body.dark .student-detail-box {
      border-radius: 18px;
      overflow: hidden;
    }

    #screenBlackoutGuard {
      display: none;
      position: fixed;
      inset: 0;
      background: #000000;
      z-index: 99999;
    }
    body.screen-blackout #screenBlackoutGuard { display: block; }
    @media print {
      body * { visibility: hidden !important; }
      body { background: #000000 !important; }
    }

    #thuluthBg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 70;
      display: block;
      overflow: hidden;
    }
    .thuluth-word-wrap {
      position: absolute;
      left: -90px;
      top: 18%;
      pointer-events: auto;
      animation: movingJakhWord 38s linear infinite;
    }
    .thuluth-phrase {
      font-family: 'Aref Ruqaa', 'Cairo', serif;
      position: relative;
      padding: 5px 10px;
      border: 1px solid rgba(225, 198, 142, 0.42);
      border-radius: 999px;
      background: rgba(16, 35, 45, 0.82);
      backdrop-filter: blur(8px);
      font-size: 0.82rem;
      font-weight: 900;
      color: #f5e8c6;
      transform: rotate(-8deg);
      user-select: none;
      white-space: nowrap;
      line-height: 1.3;
      box-shadow: 0 8px 24px rgba(16, 45, 57, 0.24);
      cursor: pointer;
      pointer-events: auto;
      outline: 1px solid rgba(225, 198, 142, 0.24);
      box-shadow:
        0 0 8px rgba(225, 198, 142, 0.32),
        0 0 18px rgba(179, 139, 78, 0.20),
        0 8px 24px rgba(16, 45, 57, 0.24);
      filter: drop-shadow(0 0 7px rgba(225, 198, 142, 0.28));
      animation: jakhWordGlow 2.2s ease-in-out infinite alternate;
    }
    .thuluth-close-btn {
      position: absolute;
      left: -10px;
      top: -10px;
      z-index: 71;
      width: 24px;
      height: 24px;
      border: 1.5px solid rgba(245, 232, 198, 0.86);
      border-radius: 50%;
      background: #16484a;
      color: #ffffff;
      display: grid;
      place-items: center;
      font-size: 0.82rem;
      line-height: 1;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 0 10px rgba(225, 198, 142, 0.48);
      pointer-events: auto;
    }
    @keyframes jakhWordGlow {
      0% { filter: drop-shadow(0 0 4px rgba(225, 198, 142, 0.18)) brightness(0.92); }
      100% { filter: drop-shadow(0 0 12px rgba(225, 198, 142, 0.56)) brightness(1.18); }
    }
    .thuluth-phrase:active {
      animation-play-state: paused;
      transform: scale(1.12) rotate(-2deg);
    }
    @keyframes movingJakhWord {
      0% { left: -90px; top: 18%; transform: rotate(-8deg) scale(0.92); }
      25% { left: 28%; top: 76%; transform: rotate(5deg) scale(1); }
      50% { left: 72%; top: 38%; transform: rotate(-5deg) scale(0.96); }
      75% { left: 42%; top: 8%; transform: rotate(7deg) scale(1); }
      100% { left: calc(100% + 30px); top: 62%; transform: rotate(-7deg) scale(0.92); }
    }

    .jakh-booking-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 120;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(7, 20, 25, 0.68);
      backdrop-filter: blur(10px);
    }
    .jakh-booking-modal.open { display: flex; }
    .jakh-booking-card {
      width: min(520px, 100%);
      position: relative;
      text-align: center;
      padding: 30px 24px 24px;
      border-radius: 24px;
      border: 1px solid rgba(225, 198, 142, 0.38);
      background: var(--surface);
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.28);
      animation: bookingPop 0.32s ease-out;
    }
    @keyframes bookingPop {
      from { opacity: 0; transform: scale(0.86) translateY(18px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .jakh-booking-close {
      position: absolute;
      top: 12px;
      left: 12px;
      width: 36px;
      height: 36px;
      border: 1px solid var(--bdr);
      border-radius: 50%;
      background: var(--surface-soft);
      color: var(--txt);
      cursor: pointer;
      font-weight: 900;
    }
    .jakh-booking-icon {
      width: 70px;
      height: 70px;
      margin: 0 auto 12px;
      display: grid;
      place-items: center;
      border-radius: 22px;
      background: linear-gradient(135deg, #16484a, #1b5b54);
      color: #fff;
      font-size: 2rem;
      box-shadow: 0 16px 34px rgba(16, 45, 57, 0.24);
    }
    .jakh-booking-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 20px;
    }
    .jakh-prayer-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 125;
      align-items: center;
      justify-content: center;
      padding: 22px;
      background: rgba(7, 20, 25, 0.74);
      backdrop-filter: blur(12px);
    }
    .jakh-prayer-modal.open { display: flex; }
    .jakh-prayer-arch {
      position: relative;
      width: min(470px, 92vw);
      min-height: 410px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 70px 38px 38px;
      border: 4px solid #d4b56a;
      border-bottom-width: 10px;
      border-radius: 230px 230px 28px 28px;
      background:
        radial-gradient(circle at 50% 24%, rgba(231, 190, 114, 0.18), transparent 8rem),
        linear-gradient(145deg, #fffdf7 0%, #edf7f4 100%);
      box-shadow:
        0 0 0 8px rgba(22, 72, 74, 0.28),
        0 28px 70px rgba(0, 0, 0, 0.32),
        inset 0 0 38px rgba(212, 181, 106, 0.16);
      animation: prayerOpen 0.38s ease-out;
      overflow: hidden;
    }
    .jakh-prayer-arch::before,
    .jakh-prayer-arch::after {
      content: "◆";
      position: absolute;
      top: 34px;
      color: #16484a;
      font-size: 1.2rem;
      text-shadow: 0 0 14px rgba(22, 72, 74, 0.24);
    }
    .jakh-prayer-arch::before { right: 42px; }
    .jakh-prayer-arch::after { left: 42px; }
    @keyframes prayerOpen {
      from { opacity: 0; transform: translateY(28px) scale(0.88); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .jakh-prayer-text {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
      color: #16484a;
      font-size: clamp(1.35rem, 4vw, 2.05rem);
      line-height: 1.75;
      font-weight: 900;
    }
    .jakh-prayer-close,
    .jakh-prayer-hide {
      border: 1px solid var(--bdr);
      border-radius: 12px;
      background: var(--surface-soft);
      color: var(--txt);
      cursor: pointer;
      font-weight: 900;
      padding: 9px 14px;
    }
    .jakh-prayer-actions {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 18px;
      flex-wrap: wrap;
    }
    @media (max-width: 520px) {
      .jakh-booking-actions { grid-template-columns: 1fr; }
    }

    .page-layer { position: relative; z-index: 1; }

    .topbar {
      background: color-mix(in srgb, var(--surface) 88%, transparent);
      backdrop-filter: blur(24px) saturate(140%);
      -webkit-backdrop-filter: blur(24px) saturate(140%);
      border-bottom: 1px solid var(--bdr);
      min-height: 92px;
      padding: 20px clamp(16px, 3vw, 38px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      position: sticky;
      top: 0;
      z-index: 25;
      box-shadow: var(--shadow-sm);
    }
    .brand-box { display: flex; align-items: center; gap: 13px; }
    .brand-logo-badge {
      width: 64px; height: 64px; border-radius: 18px;
      background: linear-gradient(135deg, #102d39 0%, #1b5b54 68%, #b38b4e 100%);
      color: #fff; font-weight: 900; display: grid; place-items: center; font-size: 0.88rem;
      box-shadow: 0 12px 28px rgba(16, 45, 57, 0.24);
      letter-spacing: -0.5px;
      font-family: "Diwani", "Diwani Letter", "DecoType Thuluth", "Traditional Arabic", "Aref Ruqaa", "Cairo", serif;
      font-size: 0.78rem;
      line-height: 1.15;
      text-align: center;
      padding: 0;
      overflow: hidden;
    }
    .brand-logo-badge img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .forum-question-text { color: var(--txt); white-space: pre-wrap; overflow-wrap: anywhere; }
    .forum-admin-reply { color: var(--txt); white-space: pre-wrap; overflow-wrap: anywhere; line-height: 2; }
    .forum-sender-tag { font-size: 0.74rem; font-weight: 900; }
    .forum-student-tag { color: var(--accent); }
    .forum-team-tag { color: #167451; }
    body.dark .forum-team-tag { color: #73d6a6; }
    .row.forum-post-card {
      position: relative;
      display: block;
      overflow: hidden;
      border: 1px solid var(--bdr);
      border-radius: 22px;
      background: linear-gradient(145deg, var(--surface), color-mix(in srgb, var(--surface-soft) 45%, var(--surface)));
      padding: clamp(16px, 2.4vw, 24px);
      margin-top: 0;
      box-shadow: var(--shadow-sm);
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }
    .forum-post-card::before {
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      width: 4px;
      background: linear-gradient(180deg, #1b5b54, #b38b4e);
      content: "";
    }
    .forum-post-head { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding-bottom:13px; border-bottom:1px solid var(--bdr); }
    .forum-question-text { margin:14px 0 !important; padding:15px 17px; border:1px solid var(--bdr); border-radius:16px; background:color-mix(in srgb, var(--surface-soft) 78%, var(--surface)); line-height:2; }
    .forum-reply-panel { margin-top:14px; padding:15px 17px; border:1px solid color-mix(in srgb, #167451 22%, var(--bdr)); border-right:4px solid #167451; border-radius:16px; background:color-mix(in srgb, #167451 7%, var(--surface)); }
    body.dark .forum-reply-panel { border-color:rgba(115, 214, 166, 0.22); border-right-color:#73d6a6; background:rgba(115, 214, 166, 0.08); }
    .forum-board-hero {
      position: relative;
      display: flex;
      align-items: center;
      gap: 16px;
      overflow: hidden;
      margin-bottom: 18px;
      padding: clamp(20px, 4vw, 30px);
      border: 1px solid rgba(225, 198, 142, 0.28);
      border-radius: 24px;
      background:
        radial-gradient(circle at 8% 15%, rgba(225, 198, 142, 0.24), transparent 30%),
        linear-gradient(125deg, #102d39, #1b5b54 72%, #286e62);
      color: #fff;
      box-shadow: 0 18px 42px rgba(16, 45, 57, 0.2);
    }
    .forum-board-icon { display:grid; flex:0 0 58px; width:58px; height:58px; place-items:center; border:1px solid rgba(255,255,255,.25); border-radius:18px; background:rgba(255,255,255,.12); font-size:1.7rem; }
    .forum-board-copy { flex:1; min-width:0; }
    .forum-board-eyebrow { color:#e1c68e; font-size:.78rem; font-weight:900; }
    .forum-board-title { margin-top:2px; font-size:clamp(1.2rem, 3vw, 1.65rem); font-weight:900; line-height:1.5; }
    .forum-board-description { margin-top:4px; color:rgba(255,255,255,.82); font-size:.86rem; line-height:1.8; }
    .forum-board-branch { flex:0 0 auto; padding:8px 13px; border:1px solid rgba(225,198,142,.4); border-radius:999px; background:rgba(0,0,0,.12); color:#fff; font-size:.82rem; font-weight:900; }
    .forum-branch-tabs { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px; }
    .forum-compose-card { margin-bottom:18px; border-top:4px solid var(--accent); }
    .forum-compose-heading { display:flex; align-items:center; gap:10px; margin-bottom:12px; }
    .forum-compose-heading-icon { display:grid; width:40px; height:40px; flex:0 0 40px; place-items:center; border-radius:13px; background:var(--surface-soft); font-size:1.2rem; }
    .forum-feed-card { padding:clamp(16px, 2.5vw, 24px); }
    .forum-feed-heading { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:14px; }
    .forum-post-count { padding:5px 11px; border:1px solid var(--bdr); border-radius:999px; background:var(--surface-soft); color:var(--accent); font-size:.78rem; font-weight:900; }
    .forum-post-list { display:grid; gap:14px; }
    .forum-empty-state { display:grid; justify-items:center; gap:8px; padding:30px 16px; border:1px dashed var(--bdr); border-radius:18px; text-align:center; }
    .forum-empty-state > span { font-size:2rem; }
    .student-forum-post:hover { transform:translateY(-2px); border-color:color-mix(in srgb, var(--accent) 40%, var(--bdr)); box-shadow:var(--shadow-md); }
    .forum-post-author { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .forum-post-date { padding:4px 9px; border-radius:999px; background:var(--surface-soft); font-size:.74rem; }
    .forum-reply-heading { display:flex; align-items:center; gap:10px; margin-bottom:8px; }
    .forum-reply-icon { display:grid; width:34px; height:34px; flex:0 0 34px; place-items:center; border-radius:11px; background:rgba(22,116,81,.12); color:#167451; font-weight:900; }
    body.dark .forum-reply-icon { background:rgba(115,214,166,.14); color:#73d6a6; }
    .forum-reply-author { margin-top:1px; color:var(--muted); font-size:.76rem; }
    .forum-pending-reply { display:flex; align-items:center; gap:8px; margin-top:13px; padding:10px 13px; border:1px dashed var(--bdr); border-radius:13px; color:var(--muted); font-size:.82rem; font-weight:700; }
    @media (max-width: 600px) {
      .forum-board-hero { align-items:flex-start; flex-wrap:wrap; gap:12px; }
      .forum-board-icon { width:48px; height:48px; flex-basis:48px; border-radius:15px; font-size:1.4rem; }
      .forum-board-branch { margin-inline-start:60px; }
    }
    .forum-reply-form { align-items:center; padding-top:10px; border-top:1px solid var(--bdr); }
    .forum-reply-form input[type="file"] { display:none !important; }
    .forum-attachment-picker { display:inline-flex; align-items:center; justify-content:center; gap:6px; min-height:42px; padding:8px 13px; border:1px solid var(--bdr); border-radius:12px; background:var(--surface-soft); color:var(--txt); cursor:pointer; font-weight:800; font-size:.82rem; }
    .forum-attachment-picker:hover { border-color:var(--accent); background:var(--surface); }
    .forum-attachment-preview { display:none; align-items:center; gap:8px; flex-wrap:wrap; width:100%; padding:10px; border-radius:12px; background:var(--surface-soft); }
    .forum-attachment-preview.visible { display:flex; }
    .forum-attachment-preview audio { width:min(100%, 440px); }
    .forum-recording-status { color:var(--muted); font-size:.78rem; font-weight:800; }
    .brand-thuluth-name {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
      font-size: 1.28rem;
      line-height: 1.45;
      letter-spacing: 0.2px;
    }

    .notif-bell-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
    }
    .blue-bell-btn {
      position: relative;
      width: 44px;
      height: 44px;
      border-radius: 14px;
      border: 1.5px solid var(--accent-2);
      background: linear-gradient(135deg, var(--accent-dark), var(--accent-2));
      color: #ffffff;
      font-size: 1.15rem;
      font-weight: 900;
      display: grid;
      place-items: center;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(16, 45, 57, 0.24);
      transition: transform 0.16s ease;
    }
    .blue-bell-btn:hover { transform: translateY(-1px) scale(1.04); }
    .blue-bell-btn.has-alert { animation: bellPulse 1.4s infinite ease-in-out; }
    @keyframes bellPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(179, 139, 78, 0.52); }
      50% { box-shadow: 0 0 0 9px rgba(179, 139, 78, 0); }
    }
    .bell-badge-num {
      position: absolute;
      top: -6px;
      left: -6px;
      min-width: 21px;
      height: 21px;
      padding: 0 5px;
      border-radius: 999px;
      background: #ef4444;
      color: #ffffff;
      font-size: 0.72rem;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--surface);
    }
    .bell-badge-num.hidden-badge { display: none; }

    .notif-popover {
      display: none;
      position: fixed;
      top: 70px;
      left: 24px;
      width: min(360px, calc(100vw - 28px));
      max-height: 390px;
      overflow-y: auto;
      background: var(--surface);
      border: 1.5px solid var(--bdr);
      border-radius: 20px;
      box-shadow: var(--shadow-lg);
      padding: 15px;
      z-index: 90;
    }
    .notif-popover.open { display: block; }
    .notif-item-card {
      padding: 11px 13px;
      border-radius: 14px;
      background: var(--surface-soft);
      border: 1px solid var(--bdr);
      margin-top: 8px;
      font-size: 0.84rem;
    }

    .mode-switch {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px 4px 6px;
      border-radius: 999px;
      background: var(--surface-soft);
      border: 1px solid var(--bdr);
      cursor: pointer;
      user-select: none;
      transition: border-color 0.2s ease, background-color 0.2s ease;
    }
    .mode-switch:hover { border-color: var(--accent); }
    .mode-switch input { position: absolute; opacity: 0; width: 0; height: 0; }
    .mode-track {
      position: relative;
      width: 48px;
      height: 26px;
      border-radius: 999px;
      background: #a7b3ae;
      transition: background-color 0.25s ease;
      display: inline-block;
    }
    .mode-track::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 2px 6px rgba(16, 45, 57, 0.24);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .mode-switch input:checked + .mode-track { background: var(--accent); }
    .mode-switch input:checked + .mode-track::after { transform: translateX(22px); }
    .mode-text { font-size: 0.82rem; font-weight: 800; color: var(--txt); }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 11px 20px;
      border-radius: 14px;
      border: 1px solid transparent;
      font-weight: 800;
      cursor: pointer;
      text-decoration: none;
      font-size: 0.9rem;
      transition: transform 0.16s ease, box-shadow 0.2s ease, background-color 0.2s ease, opacity 0.2s ease;
    }
    .btn:hover { transform: translateY(-2px); }
    .btn:active { transform: translateY(0) scale(0.985); }

    .btn-blue {
      background: linear-gradient(135deg, #16484a 0%, #1b5b54 100%);
      color: #fff;
      box-shadow: 0 9px 24px rgba(16, 45, 57, 0.24);
    }
    .btn-blue:hover { box-shadow: 0 13px 32px rgba(16, 45, 57, 0.32); }

    .btn-teal {
      background: linear-gradient(135deg, #1b5b54 0%, #34786c 100%);
      color: #fff;
      box-shadow: 0 7px 20px rgba(16, 45, 57, 0.22);
    }
    .btn-teal:hover { box-shadow: 0 11px 26px rgba(16, 45, 57, 0.30); }

    .btn-gold {
      background: linear-gradient(135deg, #b38b4e, #e1c68e);
      color: #17383d;
      box-shadow: 0 6px 18px rgba(179, 139, 78, 0.24);
    }
    .btn-red {
      background: linear-gradient(135deg, #ef4444, #dc2626);
      color: #fff;
      box-shadow: 0 6px 16px rgba(239, 68, 68, 0.24);
    }
    .btn-out {
      background: var(--surface);
      color: var(--txt);
      border-color: var(--bdr);
      box-shadow: var(--shadow-sm);
    }
    .btn-out:hover { border-color: var(--accent); background: var(--surface-soft); }
    .btn-sm { padding: 7px 14px; font-size: 0.82rem; border-radius: 11px; }
    .btn {
      position: relative;
      overflow: hidden;
      transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;
    }
    .btn::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.18) 48%, transparent 70%);
      transform: translateX(130%);
      transition: transform 0.55s ease;
    }
    .btn:hover { transform: translateY(-2px); filter: brightness(1.06); }
    .btn:hover::after { transform: translateX(-130%); }

    .card, .right-drawer, .landing-hero-card, .course-card, .student-detail-box, .q-builder-card {
      background: var(--surface);
      border: 1px solid var(--bdr);
      border-radius: 24px;
      box-shadow: var(--shadow-md);
      transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
    }
    .card { padding: 24px; margin-bottom: 18px; position: relative; }
    body.dark .card,
    body.dark .landing-hero-card {
      animation: panelEnter 0.55s cubic-bezier(.2,.75,.25,1) both;
    }
    @keyframes panelEnter {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes softFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-7px); }
    }
    body.dark .hero-teacher-frame,
    body.dark .support-fab-btn {
      animation: softFloat 5.5s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }
    }
    .course-card:hover, .landing-hero-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
      border-color: var(--accent);
    }

    .jakh-week-banner {
      background: linear-gradient(125deg, #102d39 0%, #1b5b54 100%);
      color: #fff;
      padding: 22px 26px;
      border-radius: 22px;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      box-shadow: var(--shadow-md);
    }
    .you-here-pill {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 6px 15px; border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.72);
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff; font-weight: 800; font-size: 0.84rem; white-space: nowrap;
    }
    .lecture-accordion-list { display: flex; flex-direction: column; gap: 13px; }
    .lec-accordion-item {
      border-radius: 18px;
      border: 1.5px solid var(--bdr);
      background: var(--surface);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
      transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.18s ease;
    }
    .lec-accordion-item.is-open {
      border-color: var(--accent);
      box-shadow: var(--shadow-md);
    }
    .lec-accordion-header {
      width: 100%;
      background: var(--surface-soft);
      border: none;
      color: var(--txt);
      padding: 17px 21px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      cursor: pointer;
      text-align: right;
      transition: background-color 0.22s ease, color 0.22s ease;
    }
    .lec-accordion-item.is-open .lec-accordion-header {
      background: linear-gradient(125deg, #102d39 0%, #1b5b54 100%);
      color: #ffffff;
    }
    .lec-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }
    .lec-chevron-circle {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #1e88e5;
      color: #ffffff;
      display: grid;
      place-items: center;
      font-weight: 900;
      font-size: 0.9rem;
      box-shadow: 0 4px 12px rgba(179, 139, 78, 0.28);
      transition: transform 0.25s ease;
    }
    .lec-accordion-item:not(.is-open) .lec-chevron-circle { transform: rotate(180deg); }
    .lec-counter-badge { font-weight: 800; font-size: 0.9rem; opacity: 0.92; direction: ltr; }
    .lec-header-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
      flex: 1;
    }
    .lec-main-title { font-weight: 900; font-size: 1.05rem; line-height: 1.45; }
    .lec-sub-icons { font-size: 0.85rem; opacity: 0.9; display: flex; align-items: center; gap: 6px; }

    .lec-accordion-body {
      display: none;
      padding: 18px;
      background: var(--surface);
      border-top: 1px solid var(--bdr);
    }
    .lec-accordion-item.is-open .lec-accordion-body { display: block; }

    .sub-topic-list { display: flex; flex-direction: column; gap: 10px; }
    .sub-topic-card {
      border: 1px solid var(--bdr);
      border-radius: 15px;
      background: var(--surface-soft);
      overflow: hidden;
      transition: border-color 0.2s ease;
    }
    .sub-topic-card.sub-open { border-color: var(--accent); }
    .sub-topic-head {
      width: 100%;
      background: transparent;
      border: none;
      color: var(--txt);
      padding: 13px 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      font-weight: 800;
      font-size: 0.98rem;
      text-align: right;
    }
    .sub-topic-left {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--muted);
      font-size: 0.86rem;
      font-weight: 800;
    }
    .sub-topic-panel {
      display: none;
      padding: 15px 18px 17px;
      background: var(--surface);
      border-top: 1px solid var(--bdr);
    }
    .sub-topic-card.sub-open .sub-topic-panel { display: block; }

    .jakh-action-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 9px 17px; border-radius: 12px;
      background: linear-gradient(135deg, #16484a, #1b5b54);
      color: #ffffff; font-weight: 800; font-size: 0.85rem;
      text-decoration: none; border: none; cursor: pointer;
      box-shadow: 0 5px 14px rgba(13, 71, 161, 0.28);
      transition: transform 0.15s ease, opacity 0.15s ease;
    }
    .jakh-action-btn:hover { transform: translateY(-1px); opacity: 0.96; }

    .field { margin-bottom: 14px; }
    label { display: block; font-weight: 800; margin-bottom: 6px; font-size: 0.88rem; color: var(--txt); }

    .pwd-input-wrap { position: relative; display: flex; align-items: center; }
    .pwd-input-wrap input { padding-left: 44px; }
    .pwd-eye-btn {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: var(--muted);
      cursor: pointer;
      font-size: 1.05rem;
      line-height: 1;
      padding: 4px;
      display: grid;
      place-items: center;
    }
    .pwd-eye-btn:hover { color: var(--accent); }

    input, select, textarea {
      width: 100%;
      padding: 12px 15px;
      border-radius: 14px;
      border: 1px solid var(--bdr);
      background: var(--surface-soft);
      color: var(--txt);
      font-size: 0.94rem;
      font-weight: 600;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    }
    input:focus, select:focus, textarea:focus {
      background: var(--surface);
      border-color: var(--accent);
      box-shadow: 0 0 0 4px rgba(22, 72, 74, 0.13);
    }
    textarea { min-height: 96px; resize: vertical; }
    input[type="radio"], input[type="checkbox"] { width: auto; box-shadow: none; }

    .support-fab-btn {
      position: fixed;
      bottom: 20px;
      right: 20px;
      height: 58px;
      width: 58px;
      padding: 0;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #16484a 0%, #1b5b54 100%);
      color: #ffffff;
      font-weight: 900;
      font-size: 0.95rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 14px 32px rgba(16, 45, 57, 0.34);
      z-index: 110;
      transition: transform 0.18s ease, box-shadow 0.2s ease;
    }
    .support-fab-btn:hover {
      transform: translateY(-2px) scale(1.03);
      box-shadow: 0 18px 38px rgba(13, 71, 161, 0.52);
    }
    .support-fab-icon {
      width: 35px;
      height: 35px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: grid;
      place-items: center;
      font-size: 1.15rem;
    }
    .support-fab-dot {
      position: relative;
      min-width: 22px;
      height: 22px;
      padding: 0 6px;
      border-radius: 999px;
      background: #ef4444;
      color: #ffffff;
      font-size: 0.76rem;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .support-fab-dot.hidden-badge { display: none; }
    .team-workspace {
      max-width: 1080px !important;
      margin: 24px auto !important;
      padding: clamp(18px, 3vw, 32px) !important;
      border: 1px solid var(--bdr);
      border-radius: 28px;
      background:
        radial-gradient(circle at 95% 0%, rgba(179, 139, 78, 0.12), transparent 18rem),
        linear-gradient(145deg, var(--surface), var(--surface-soft));
      box-shadow: var(--shadow-lg);
    }
    .team-hero {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      flex-wrap: wrap;
      padding: clamp(18px, 3vw, 28px);
      margin: -4px -4px 20px;
      border: 1px solid var(--bdr);
      border-radius: 22px;
      background: linear-gradient(125deg, rgba(22, 72, 74, 0.12), rgba(179, 139, 78, 0.08));
    }
    .team-hero h2 { font-size: clamp(1.35rem, 3vw, 1.8rem); }
    .team-tabs {
      display: flex;
      gap: 9px;
      flex-wrap: wrap;
      padding: 0 0 16px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--bdr);
    }
    .team-tabs .btn {
      min-height: 42px;
      border-radius: 13px;
      padding-inline: 16px;
    }
    .team-quick-card {
      padding: 18px;
      margin-bottom: 20px;
      border: 1px solid var(--bdr);
      border-radius: 20px;
      background: var(--surface);
    }
    .team-last-reply {
      padding: 12px 14px;
      margin: 10px 0;
      border-inline-start: 4px solid var(--accent);
      border-radius: 12px;
      background: var(--surface-soft);
    }
    .team-workspace > .row,
    .team-workspace > .card {
      border-radius: 18px;
      border-color: var(--bdr);
    }
    .team-section-content > h3 {
      padding-bottom: 10px;
      margin-top: 20px;
      border-bottom: 1px solid var(--bdr);
    }
    .dashboard-icon { width: 21px; height: 21px; display: block; flex: 0 0 auto; }
    .admin-shell {
      max-width: 1500px;
      grid-template-columns: minmax(0, 1fr) 286px;
      gap: 22px;
      margin-top: 28px;
    }
    .admin-main { min-width: 0; }
    .admin-page-head {
      position: relative;
      isolation: isolate;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      min-height: 158px;
      padding: clamp(22px, 3.2vw, 36px);
      margin-bottom: 20px;
      overflow: hidden;
      border: 1px solid rgba(226, 195, 126, 0.3);
      border-radius: 28px;
      color: #f8f2e5;
      background:
        radial-gradient(circle at 8% 105%, rgba(201, 164, 96, 0.26), transparent 16rem),
        radial-gradient(circle at 90% 0%, rgba(75, 156, 147, 0.34), transparent 17rem),
        linear-gradient(118deg, #102d39 0%, #16484a 58%, #1b5b54 100%);
      box-shadow: 0 22px 48px rgba(11, 42, 48, 0.2);
    }
    .admin-page-head::after {
      content: "";
      position: absolute;
      z-index: -1;
      width: 230px;
      height: 230px;
      left: -60px;
      top: -105px;
      border: 1px solid rgba(238, 215, 164, 0.2);
      border-radius: 50%;
      box-shadow: 0 0 0 22px rgba(238, 215, 164, 0.035), 0 0 0 48px rgba(238, 215, 164, 0.025);
    }
    .admin-page-heading { display: flex; align-items: center; gap: 16px; }
    .admin-page-mark {
      width: 62px;
      height: 62px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(237, 215, 171, 0.5);
      border-radius: 20px;
      color: #f0d7a1;
      background: rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 12px 28px rgba(5, 23, 28, 0.18);
    }
    .admin-page-mark .dashboard-icon { width: 30px; height: 30px; }
    .admin-page-eyebrow { color: #e7d4a9; font-size: 0.78rem; font-weight: 900; letter-spacing: 0.08em; }
    .admin-page-head h1 { margin-top: 3px; font-size: clamp(1.45rem, 3vw, 2rem); line-height: 1.35; font-weight: 900; }
    .admin-page-head p { margin-top: 4px; color: rgba(248, 242, 229, 0.76); font-size: 0.9rem; }
    .admin-head-actions { display: flex; align-items: center; gap: 9px; }
    .admin-head-actions .btn { border: 1px solid rgba(240, 215, 161, 0.34); background: rgba(255, 255, 255, 0.09); color: #fff; }
    .admin-head-actions .btn:hover { background: rgba(255, 255, 255, 0.16); transform: translateY(-2px); }
    #adminShell .right-drawer {
      position: sticky;
      top: 84px;
      padding: 18px 14px;
      overflow: hidden;
      border: 1px solid rgba(227, 197, 132, 0.25);
      border-radius: 26px;
      color: #f3f5ef;
      background:
        radial-gradient(circle at 100% 0%, rgba(71, 158, 146, 0.25), transparent 13rem),
        linear-gradient(165deg, #102a35 0%, #123a42 58%, #164c4b 100%);
      box-shadow: 0 22px 48px rgba(11, 42, 48, 0.2);
    }
    .admin-sidebar-brand { display: flex; align-items: center; gap: 11px; padding: 4px 5px 18px; margin-bottom: 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.12); }
    .admin-sidebar-emblem {
      width: 43px;
      height: 43px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(234, 207, 151, 0.52);
      border-radius: 15px;
      color: #f0d7a1;
      background: linear-gradient(145deg, rgba(230, 202, 145, 0.18), rgba(255, 255, 255, 0.04));
    }
    .admin-sidebar-emblem .dashboard-icon { width: 24px; height: 24px; }
    .admin-sidebar-brand strong { display: block; color: #fff; font-size: 0.9rem; }
    .admin-sidebar-brand small { display: block; margin-top: 1px; color: rgba(238, 242, 232, 0.62); font-size: 0.72rem; }
    #adminShell .drawer-top { margin-bottom: 12px; }
    #adminShell .drawer-title { color: #e7d4a9; font-size: 0.73rem !important; letter-spacing: 0.12em; }
    #adminShell .collapse-btn {
      border-color: rgba(255, 255, 255, 0.16);
      color: #f3f5ef;
      background: rgba(255, 255, 255, 0.08);
    }
    .admin-menu-group { margin: 0 0 15px; }
    .admin-menu-caption { padding: 0 12px 7px; color: rgba(234, 207, 151, 0.74); font-size: 0.68rem; font-weight: 900; letter-spacing: 0.1em; }
    #adminShell .nav-item-link {
      min-height: 46px;
      gap: 11px;
      padding: 7px 9px;
      margin-bottom: 4px;
      border: 1px solid transparent;
      border-radius: 14px;
      color: rgba(245, 247, 241, 0.78);
      font-size: 0.84rem;
    }
    #adminShell .nav-item-link:hover {
      border-color: rgba(255, 255, 255, 0.12);
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
      transform: translateX(-2px);
    }
    #adminShell .nav-item-link.active {
      border-color: rgba(239, 215, 167, 0.6);
      color: #17383d;
      background: linear-gradient(120deg, #e1c68e 0%, #f5e8c6 100%);
      box-shadow: 0 9px 22px rgba(2, 17, 24, 0.2);
    }
    .admin-nav-icon {
      width: 34px;
      height: 34px;
      display: grid;
      place-items: center;
      flex: 0 0 34px;
      border: 1px solid rgba(255, 255, 255, 0.11);
      border-radius: 11px;
      color: #e3c88f;
      background: rgba(255, 255, 255, 0.055);
    }
    .admin-nav-icon .dashboard-icon { width: 19px; height: 19px; }
    #adminShell .nav-item-link.active .admin-nav-icon { border-color: rgba(25, 55, 60, 0.14); color: #24484a; background: rgba(255, 255, 255, 0.46); }
    #adminShell .admin-logout { margin-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.12); padding-top: 12px; color: #f2b1a7; }
    #adminShell.collapsed .admin-sidebar-brand { display: none; }
    .admin-shell > .admin-main > .kpi-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 13px; }
    .admin-shell .kpi-card {
      min-height: 112px;
      position: relative;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 21px;
      background: linear-gradient(140deg, #183d46, #236a67);
      box-shadow: 0 12px 28px rgba(18, 59, 65, 0.13);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .admin-shell .kpi-card::after { content: ""; position: absolute; width: 120px; height: 120px; left: -46px; bottom: -76px; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 50%; box-shadow: 0 0 0 15px rgba(255, 255, 255, 0.025); }
    .admin-shell .kpi-card:hover { transform: translateY(-3px); box-shadow: 0 17px 32px rgba(18, 59, 65, 0.2); }
    .admin-shell .kpi-card.gold-kpi { background: linear-gradient(140deg, #735b36, #b38b4e); }
    .admin-shell .kpi-icon-box { border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 15px; background: rgba(255, 255, 255, 0.13); }
    .admin-shell .kpi-icon-box .dashboard-icon { width: 24px; height: 24px; }
    .admin-main > .card,
    .admin-main > .row { border-radius: 22px; }
    .admin-main > .card { border-color: var(--bdr); box-shadow: var(--shadow-md); }
    .team-workspace {
      max-width: 1240px !important;
      padding: clamp(18px, 3.2vw, 34px) !important;
      border-color: rgba(208, 183, 128, 0.28);
      background:
        radial-gradient(circle at 95% 0%, rgba(179, 139, 78, 0.13), transparent 19rem),
        linear-gradient(145deg, var(--surface), var(--surface-soft));
      box-shadow: 0 24px 60px rgba(17, 54, 60, 0.13);
    }
    .team-hero {
      min-height: 154px;
      padding: clamp(20px, 3vw, 32px);
      border: 1px solid rgba(226, 195, 126, 0.32);
      border-radius: 26px;
      color: #f8f2e5;
      background:
        radial-gradient(circle at 3% 110%, rgba(201, 164, 96, 0.25), transparent 17rem),
        linear-gradient(118deg, #102d39 0%, #16484a 58%, #1b5b54 100%);
      box-shadow: 0 16px 36px rgba(11, 42, 48, 0.16);
    }
    .team-hero .pill { border: 1px solid rgba(239, 215, 167, 0.32); color: #f3dfb2; background: rgba(255, 255, 255, 0.09); }
    .team-hero h2 { color: #fff; }
    .team-hero .muted { color: rgba(248, 242, 229, 0.72); }
    .team-hero .btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; }
    .team-hero .btn .dashboard-icon { width: 17px; height: 17px; }
    .team-brand-row { display: flex; align-items: center; gap: 15px; }
    .team-brand-mark {
      width: 58px;
      height: 58px;
      display: grid;
      place-items: center;
      flex: 0 0 58px;
      border: 1px solid rgba(237, 215, 171, 0.5);
      border-radius: 19px;
      color: #f0d7a1;
      background: rgba(255, 255, 255, 0.08);
    }
    .team-brand-mark .dashboard-icon { width: 29px; height: 29px; }
    .team-workspace .kpi-card {
      min-height: 102px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 20px;
      background: linear-gradient(140deg, #183d46, #236a67);
      box-shadow: 0 12px 26px rgba(18, 59, 65, 0.12);
    }
    .team-workspace .kpi-card.gold-kpi { background: linear-gradient(140deg, #735b36, #b38b4e); }
    .team-workspace .kpi-icon-box { border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(255, 255, 255, 0.13); }
    .team-workspace .kpi-icon-box .dashboard-icon { width: 23px; height: 23px; }
    .team-tabs {
      gap: 8px;
      padding: 8px;
      border: 1px solid var(--bdr);
      border-radius: 19px;
      background: rgba(255, 255, 255, 0.42);
    }
    body.dark .team-tabs { background: rgba(255, 255, 255, 0.025); }
    .team-tabs .btn {
      min-height: 46px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border-radius: 13px;
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }
    .team-tabs .btn:hover { transform: translateY(-2px); }
    .team-tabs .btn-blue { box-shadow: 0 8px 20px rgba(18, 93, 93, 0.18); }
    .team-tabs .dashboard-icon { width: 18px; height: 18px; }
    .team-quick-card {
      border-color: rgba(205, 178, 119, 0.34);
      background:
        radial-gradient(circle at 100% 0%, rgba(229, 199, 139, 0.14), transparent 16rem),
        var(--surface);
      box-shadow: var(--shadow-sm);
    }
    .team-quick-title { display: flex; align-items: center; gap: 10px; }
    .team-quick-title .admin-nav-icon { color: var(--accent); border-color: var(--bdr); background: var(--surface-soft); }
    @media (max-width: 1100px) {
      .admin-shell > .admin-main > .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 880px) {
      .admin-shell, .admin-shell.collapsed { grid-template-columns: minmax(0, 1fr); gap: 16px; }
      #adminShell > .admin-main { order: 1; }
      #adminShell > aside { order: 0; position: static; }
      #adminShell .right-drawer { padding: 13px; }
      .admin-sidebar-brand { display: none; }
      #adminShell .admin-menu-group { display: flex; gap: 7px; overflow-x: auto; margin-bottom: 8px; padding-bottom: 4px; scrollbar-width: none; }
      #adminShell .admin-menu-group::-webkit-scrollbar { display: none; }
      #adminShell .admin-menu-caption { display: none; }
      #adminShell .nav-item-link { width: max-content; min-width: max-content; min-height: 44px; justify-content: flex-start; padding: 5px 9px; margin: 0; }
      #adminShell .nav-item-link .nav-label, #adminShell .admin-logout .nav-label { display: inline; }
      #adminShell .admin-logout { display: inline-flex; width: max-content; min-width: max-content; margin: 0; padding: 5px 9px; border: 0; }
      .admin-menu-icon-link { flex: 0 0 auto; }
    }
    @media (max-width: 640px) {
      .admin-shell { padding-inline: 12px; margin-top: 14px; }
      .admin-page-head { min-height: auto; align-items: flex-start; padding: 20px; border-radius: 22px; }
      .admin-page-heading { align-items: flex-start; gap: 11px; }
      .admin-page-mark { width: 48px; height: 48px; flex: 0 0 48px; border-radius: 15px; }
      .admin-page-mark .dashboard-icon { width: 24px; height: 24px; }
      .admin-page-head p { max-width: 26rem; font-size: 0.8rem; }
      .admin-head-actions .btn { width: 42px; min-width: 42px; padding: 9px; font-size: 0; }
      .admin-head-actions .dashboard-icon { width: 20px; height: 20px; }
      .admin-shell > .admin-main > .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
      .admin-shell .kpi-card { min-height: 94px; padding: 14px; border-radius: 17px; }
      .admin-shell .kpi-num { font-size: 1.35rem; }
      .admin-shell .kpi-lbl { font-size: 0.74rem; }
      .admin-shell .kpi-icon-box { width: 38px; height: 38px; }
      .team-workspace { margin: 12px auto !important; padding: 14px !important; border-radius: 21px; }
      .team-hero { align-items: flex-start; margin: 0 0 14px; padding: 18px; border-radius: 21px; }
      .team-brand-mark { width: 46px; height: 46px; flex-basis: 46px; border-radius: 15px; }
      .team-brand-mark .dashboard-icon { width: 24px; height: 24px; }
      .team-tabs { overflow-x: auto; flex-wrap: nowrap; padding: 6px; }
      .team-tabs .btn { flex: 0 0 auto; padding-inline: 12px; }
      .team-workspace .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
      .team-workspace .kpi-card { min-height: 90px; padding: 13px; border-radius: 17px; }
      .team-workspace .kpi-num { font-size: 1.4rem; }
      .team-workspace .kpi-lbl { font-size: 0.72rem; }
      .team-workspace .kpi-icon-box { width: 38px; height: 38px; }
      .team-hero > div:last-child { width: 100%; }
      .team-hero > div:last-child .btn { flex: 1 1 130px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .admin-shell *, .team-workspace * { scroll-behavior: auto !important; transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
    }
    .support-chat-window {
      display: none;
      position: fixed;
      bottom: 92px;
      right: 20px;
      width: min(445px, calc(100vw - 24px));
      height: min(620px, calc(100vh - 116px));
      background: var(--surface);
      border: 1.5px solid var(--bdr);
      border-radius: 24px;
      box-shadow: var(--shadow-lg);
      z-index: 85;
      flex-direction: column;
      overflow: hidden;
    }
    .support-chat-window.open { display: flex; }
    .support-office-status {
      margin: 12px 16px 0;
      padding: 12px 14px;
      border-radius: 14px;
      background: linear-gradient(135deg, #16484a, #1b5b54);
      color: #fff;
      font-size: 0.86rem;
      font-weight: 900;
      text-align: center;
      box-shadow: 0 7px 0 #3f4305, 0 12px 22px rgba(63, 67, 5, 0.18);
    }
    .support-office-status.closed {
      background: linear-gradient(135deg, #74633a, #9d8a57);
      box-shadow: 0 7px 0 #574a2c, 0 12px 22px rgba(87, 74, 44, 0.18);
    }
    .outside-hours-flyer {
      position: fixed;
      z-index: 140;
      top: 18%;
      right: -420px;
      max-width: calc(100vw - 30px);
      padding: 14px 18px;
      border: 1px solid rgba(231, 190, 114, 0.62);
      border-radius: 999px;
      background: linear-gradient(135deg, #142a33, #16484a);
      color: #fff8dc;
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
      font-size: clamp(1rem, 2.4vw, 1.35rem);
      font-weight: 900;
      line-height: 1.5;
      box-shadow: 0 16px 38px rgba(7, 91, 88, 0.28);
      pointer-events: none;
      animation: outsideHoursFly 7s cubic-bezier(.22,.72,.28,1) forwards;
    }
    @keyframes outsideHoursFly {
      0% { right: -420px; transform: translateY(0) rotate(-3deg); }
      18% { right: 18px; transform: translateY(-8px) rotate(2deg); }
      72% { right: 18px; transform: translateY(38px) rotate(-1deg); }
      100% { right: calc(100% + 420px); transform: translateY(70px) rotate(3deg); }
    }
    .support-chat-header {
      background: linear-gradient(125deg, #102d39, #1b5b54);
      color: #ffffff;
      padding: 15px 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .support-chat-close {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: #ffffff;
      width: 32px;
      height: 32px;
      border-radius: 10px;
      font-weight: 900;
      cursor: pointer;
    }
    .support-chat-body {
      padding: 16px;
      overflow-y: auto;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 11px;
      background: var(--bg);
    }
    .chat-bubble-bot {
      background: var(--surface);
      border: 1px solid var(--bdr);
      color: var(--txt);
      padding: 11px 14px;
      border-radius: 16px 16px 16px 4px;
      font-size: 0.9rem;
      font-weight: 700;
      max-width: 88%;
      align-self: flex-start;
      box-shadow: var(--shadow-sm);
    }
    .chat-bubble-user {
      background: linear-gradient(135deg, #16484a, #b38b4e);
      color: #ffffff;
      padding: 11px 14px;
      border-radius: 16px 16px 4px 16px;
      font-size: 0.9rem;
      font-weight: 700;
      max-width: 88%;
      align-self: flex-end;
      box-shadow: var(--shadow-sm);
    }
    .chat-bubble-admin {
      background: rgba(95, 99, 8, 0.12);
      border: 1px solid rgba(95, 99, 8, 0.32);
      color: var(--txt);
      padding: 11px 14px;
      border-radius: 16px 16px 16px 4px;
      font-size: 0.9rem;
      font-weight: 700;
      max-width: 88%;
      align-self: flex-start;
    }
    .chat-msg-img {
      max-width: 100%;
      max-height: 190px;
      border-radius: 12px;
      margin-top: 6px;
      display: block;
      object-fit: contain;
    }
    .support-name-box {
      padding: 13px 15px;
      border-top: 1px solid var(--bdr);
      background: var(--surface);
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .support-composer-wrap {
      border-top: 1px solid var(--bdr);
      background: var(--surface);
      padding: 11px 13px;
    }
    .support-img-chip {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--surface-soft);
      border: 1px solid var(--bdr);
      border-radius: 11px;
      padding: 6px 10px;
      margin-bottom: 8px;
      font-size: 0.8rem;
      font-weight: 800;
    }
    .support-img-chip.has-img { display: flex; }
    .support-composer-row { display: flex; align-items: center; gap: 8px; }
    .arabic-ai-fab {
      position: fixed;
      left: 20px;
      bottom: 82px;
      z-index: 82;
      height: 54px;
      border: 1.5px solid rgba(225, 198, 142, 0.42);
      border-radius: 999px;
      padding: 0 16px;
      background: linear-gradient(135deg, #102d39, #1b5b54);
      color: #fff;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 14px 32px rgba(7, 91, 88, 0.28);
    }
    .arabic-ai-window {
      display: none;
      position: fixed;
      left: 20px;
      bottom: 148px;
      z-index: 86;
      width: min(430px, calc(100vw - 24px));
      height: min(580px, calc(100vh - 178px));
      border: 1.5px solid var(--bdr);
      border-radius: 22px;
      background: var(--surface);
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      flex-direction: column;
    }
    .arabic-ai-window.open { display: flex; }
    .arabic-ai-header {
      padding: 14px 16px;
      background: linear-gradient(135deg, #102d39, #1b5b54);
      color: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .arabic-ai-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      background: var(--surface-soft);
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .arabic-ai-bubble {
      max-width: 88%;
      padding: 10px 12px;
      border-radius: 15px 15px 15px 4px;
      background: var(--surface);
      border: 1px solid var(--bdr);
      font-size: 0.88rem;
      line-height: 1.85;
      box-shadow: var(--shadow-sm);
    }
    .arabic-ai-bubble.user {
      align-self: flex-end;
      border-radius: 15px 15px 4px 15px;
      background: linear-gradient(135deg, #16484a, #1b5b54);
      color: #fff;
    }
    .arabic-ai-form {
      display: flex;
      gap: 8px;
      padding: 11px;
      border-top: 1px solid var(--bdr);
      background: var(--surface);
    }
    .plus-attach-btn {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      border: 1.5px solid var(--accent);
      background: var(--surface-soft);
      color: var(--accent);
      font-size: 1.4rem;
      font-weight: 900;
      display: grid;
      place-items: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    .plus-attach-btn:hover { background: var(--accent); color: #ffffff; }

    .inline-dua-banner {
      max-width: 1240px;
      margin: 14px auto 0;
      padding: 15px 22px;
      border-radius: 20px;
      background: linear-gradient(125deg, #102d39, #1b5b54);
      color: #fff;
      box-shadow: var(--shadow-md);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      transition: max-height 0.4s ease, opacity 0.4s ease, margin 0.4s ease, padding 0.4s ease;
      max-height: 150px;
      opacity: 1;
      overflow: hidden;
    }
    .inline-dua-banner.dua-done {
      max-height: 0; opacity: 0; margin-top: 0; padding-top: 0; padding-bottom: 0; pointer-events: none;
    }
    .inline-dua-left { display: flex; align-items: center; gap: 12px; }
    .inline-dua-avatar {
      width: 52px; height: 64px; border-radius: 13px;
      object-fit: contain; object-position: center top;
      background: rgba(255, 255, 255, 0.16);
      border: 1.5px solid rgba(255, 255, 255, 0.7); flex-shrink: 0;
    }
    .inline-dua-text { font-weight: 900; font-size: 1.05rem; }
    .inline-dua-sub { font-size: 0.8rem; opacity: 0.92; }

    .glow-notice-wrap {
      max-width: 1240px;
      margin: 14px auto 0;
      padding: 0 16px;
      z-index: 15;
    }
    .glow-notice-box {
      background: var(--surface);
      color: var(--txt);
      border: 1.5px solid var(--accent);
      border-right: 5px solid var(--accent);
      border-radius: 16px;
      padding: 13px 18px;
      font-weight: 800;
      box-shadow: var(--shadow-sm);
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 14px; }
    .grid3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; }
    .row {
      background: var(--surface-soft);
      border: 1px solid var(--bdr);
      border-radius: 16px;
      padding: 14px 17px;
      margin-top: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .pill { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 800; }
    .pill-ok { background: rgba(22, 72, 74, 0.12); color: var(--accent); }
    .pill-warn { background: rgba(179, 139, 78, 0.18); color: #765a31; }
    body.dark .pill-warn { color: #f0d7a1; }
    .pill-err { background: rgba(239, 68, 68, 0.14); color: var(--err); }
    .msg-err {
      background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.35);
      color: var(--err); padding: 12px 16px; border-radius: 14px; font-weight: 800; margin-bottom: 14px;
    }
    .msg-ok {
      background: rgba(22, 72, 74, 0.10); border: 1px solid rgba(22, 72, 74, 0.28);
      color: var(--accent); padding: 12px 16px; border-radius: 14px; font-weight: 800; margin-bottom: 14px;
    }
    .muted { color: var(--muted); }

    .dash-shell {
      max-width: 1240px; margin: 22px auto; padding: 0 16px 48px;
      display: grid; grid-template-columns: 1fr 264px; gap: 20px; align-items: start;
    }
    .dash-shell.collapsed { grid-template-columns: 1fr 78px; }
    @media (max-width: 880px) { .dash-shell, .dash-shell.collapsed { grid-template-columns: 1fr; } }

    .right-drawer { padding: 17px 13px; position: sticky; top: 78px; }
    #dashShell .right-drawer {
      border-radius: 22px;
      border: 1.5px solid var(--bdr);
      background:
        radial-gradient(circle at 20% 0%, rgba(179, 139, 78, 0.10), transparent 9rem),
        var(--surface);
    }
    #dashShell .nav-item-link {
      min-height: 48px;
      border: 1px solid transparent;
    }
    #dashShell .nav-item-link:hover {
      border-color: var(--bdr);
      transform: translateX(-2px);
    }
    .drawer-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; padding: 0 4px; }
    .collapse-btn {
      width: 34px; height: 34px; border-radius: 10px; border: 1px solid var(--bdr);
      background: var(--surface-soft); color: var(--txt); font-weight: 900; cursor: pointer;
    }
    .nav-item-link {
      display: flex; align-items: center; gap: 10px; width: 100%; text-align: right;
      padding: 11px 13px; border-radius: 13px; border: none; background: transparent;
      color: var(--txt); font-weight: 800; text-decoration: none; cursor: pointer;
      font-size: 0.9rem; margin-bottom: 5px; transition: background-color 0.18s ease, color 0.18s ease;
    }
    .nav-item-link:hover { background: var(--surface-soft); }
    .nav-item-link.active {
      background: linear-gradient(135deg, #16484a 0%, #1b5b54 100%);
      color: #fff;
      box-shadow: 0 8px 22px rgba(16, 45, 57, 0.22);
    }
    .sub-nav { padding-right: 14px; margin-bottom: 8px; }
    .sub-link {
      display: block; padding: 6px 12px; border-radius: 10px; color: var(--muted);
      text-decoration: none; font-weight: 700; font-size: 0.83rem; margin-bottom: 2px;
    }
    .sub-link.active, .sub-link:hover { background: var(--surface-soft); color: var(--accent); }
    .dash-shell.collapsed .nav-label, .dash-shell.collapsed .sub-nav, .dash-shell.collapsed .drawer-title { display: none; }

    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin-bottom: 18px; }
    .student-welcome-card {
      position: relative;
      overflow: hidden;
      min-height: 190px;
      border: 1.5px solid rgba(22, 72, 74, 0.20);
      border-radius: 24px;
      padding: 24px;
      background:
        radial-gradient(circle at 90% 20%, rgba(179, 139, 78, 0.13), transparent 10rem),
        linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
      box-shadow: var(--shadow-md);
    }
    .student-welcome-card::after {
      content: "محمد يوسف";
      position: absolute;
      left: 18px;
      bottom: -16px;
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", serif;
      font-size: clamp(3.2rem, 8vw, 6.5rem);
      color: rgba(22, 72, 74, 0.08);
      pointer-events: none;
      white-space: nowrap;
    }
    .student-thuluth-title,
    .student-thuluth-title * {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif !important;
    }
    .student-thuluth-title {
      font-size: clamp(1.32rem, 3vw, 1.92rem);
      line-height: 1.35;
      color: var(--accent);
      letter-spacing: 0.2px;
      text-shadow: 0 6px 18px rgba(22, 72, 74, 0.10);
    }
    .student-progress-panel {
      display: grid;
      grid-template-columns: 170px 1fr;
      gap: 18px;
      align-items: center;
    }
    @media (max-width: 720px) {
      .student-progress-panel { grid-template-columns: 1fr; }
    }
    .student-progress-ring {
      width: 150px;
      height: 150px;
      margin: auto;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background:
        radial-gradient(circle at center, var(--surface) 57%, transparent 58%),
        conic-gradient(#16484a var(--student-progress, 0%), rgba(179, 139, 78, 0.22) 0);
      box-shadow: 0 15px 32px rgba(16, 45, 57, 0.16);
      position: relative;
    }
    .student-progress-ring strong {
      font-size: 1.55rem;
      color: var(--accent);
    }
    .student-section-heading {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", serif;
      font-size: 1.55rem;
      line-height: 1.45;
      color: var(--txt);
      margin-bottom: 12px;
    }
    .student-exam-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
      gap: 14px;
      margin-top: 16px;
    }
    .student-exam-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
      min-height: 190px;
      padding: 20px;
      border: 1px solid var(--bdr);
      border-radius: 22px;
      background:
        radial-gradient(circle at 8% 8%, rgba(179, 139, 78, .14), transparent 8rem),
        linear-gradient(145deg, var(--surface) 0%, var(--surface-soft) 100%);
      box-shadow: var(--shadow-sm);
      transition: transform .18s ease, box-shadow .18s ease;
    }
    .student-exam-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
    }
    .student-exam-card-top,
    .student-exam-card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .student-exam-card-title {
      margin-top: 9px;
      font-size: 1.08rem;
      line-height: 1.7;
      font-weight: 900;
      color: var(--txt);
    }
    .student-exam-card .btn { min-width: 130px; }
    .exam-hub-hero {
      position: relative; overflow: hidden; margin-bottom: 16px; padding: clamp(18px, 3vw, 28px);
      border: 1px solid rgba(73, 104, 232, .2); border-radius: 24px;
      background: radial-gradient(circle at 8% 10%, rgba(91, 216, 197, .2), transparent 13rem),
        linear-gradient(130deg, #182541, #3048a2 60%, #315e8c);
      color: #fff; box-shadow: var(--shadow-md);
    }
    .exam-hub-hero h2 { margin-top: 5px; font-size: clamp(1.35rem, 3vw, 1.8rem); font-weight: 900; }
    .exam-hub-hero p { max-width: 720px; margin-top: 5px; color: rgba(255,255,255,.82); font-size: .88rem; line-height: 1.8; }
    .exam-hub-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; margin-top: 18px; }
    .exam-hub-metric { padding: 11px 14px; border: 1px solid rgba(255,255,255,.18); border-radius: 15px; background: rgba(255,255,255,.1); }
    .exam-hub-metric strong { display: block; font-size: 1.35rem; line-height: 1.2; }
    .exam-hub-metric span { display: block; margin-top: 3px; color: rgba(255,255,255,.78); font-size: .75rem; font-weight: 800; }
    .exam-filterbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin: 0 0 14px; }
    .exam-filterbar .field { flex: 1 1 190px; margin: 0; }
    .exam-filterbar input, .exam-filterbar select { min-height: 44px; }
    .exam-empty-filter { display: none; }
    .exam-type-badge { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: rgba(73,104,232,.1); color: var(--accent); font-size: .75rem; font-weight: 900; }
    .exam-player { padding: clamp(16px, 3vw, 26px); }
    .exam-player-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; margin-bottom: 16px; }
    .exam-player-summary { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 8px; color: var(--muted); font-size: .82rem; font-weight: 800; }
    .exam-progress-wrap { flex: 1 1 180px; min-width: 0; }
    .exam-progress-copy { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 6px; color: var(--muted); font-size: .78rem; font-weight: 800; }
    .exam-progress-track { height: 9px; overflow: hidden; border-radius: 999px; background: var(--surface-soft); }
    .exam-progress-fill { height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, #3048b8, #4968e8, #5bd8c5); transition: width .25s ease; }
    .exam-question-nav { display: flex; gap: 7px; overflow-x: auto; padding: 2px 1px 9px; margin-bottom: 13px; scrollbar-width: thin; }
    .exam-question-jump {
      display: grid; flex: 0 0 38px; width: 38px; height: 38px; place-items: center;
      border: 1px solid var(--bdr); border-radius: 12px; background: var(--surface); color: var(--txt);
      font-weight: 900; cursor: pointer; transition: .18s ease;
    }
    .exam-question-jump.is-answered { border-color: rgba(73,104,232,.42); background: rgba(73,104,232,.1); color: var(--accent); }
    .exam-question-jump.is-current { border-color: transparent; background: linear-gradient(135deg,#4968e8,#3048b8); color: #fff; box-shadow: 0 6px 16px rgba(48,72,184,.24); }
    .exam-question { padding: clamp(15px, 2.5vw, 22px); border: 1px solid var(--bdr); border-radius: 20px; background: linear-gradient(145deg,var(--surface),var(--surface-soft)); }
    .exam-player.is-enhanced .exam-question:not(.is-current) { display: none; }
    .exam-question-title { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 13px; font-size: 1rem; line-height: 1.9; font-weight: 900; }
    .exam-question-number { display: grid; flex: 0 0 34px; width: 34px; height: 34px; place-items: center; border-radius: 11px; background: var(--accent); color: #fff; font-size: .85rem; }
    .exam-options { display: grid; gap: 9px; margin-top: 14px; }
    .exam-option {
      display: flex; align-items: flex-start; gap: 10px; margin: 0; padding: 12px 14px;
      border: 1px solid var(--bdr); border-radius: 14px; background: var(--surface); color: var(--txt);
      cursor: pointer; font-weight: 700; line-height: 1.75; transition: .18s ease;
    }
    .exam-option:hover, .exam-option.is-selected { border-color: var(--accent); background: color-mix(in srgb,var(--accent) 8%,var(--surface)); box-shadow: 0 5px 14px rgba(73,104,232,.08); }
    .exam-option input { flex: 0 0 auto; margin-top: 5px; accent-color: var(--accent); }
    .exam-player-actions { display: flex; align-items: center; justify-content: space-between; gap: 9px; flex-wrap: wrap; margin-top: 15px; }
    .exam-player-actions-group { display: flex; gap: 8px; flex-wrap: wrap; }
    .exam-question-empty { padding: 18px; text-align: center; border: 1px dashed var(--bdr); border-radius: 15px; color: var(--muted); }
    .forum-compose-card { background: radial-gradient(circle at 100% 0%, rgba(73,104,232,.08), transparent 14rem), var(--surface); }
    .forum-compose-card textarea { min-height: 132px; resize: vertical; }
    .forum-compose-tools { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:8px; }
    .forum-compose-count { color:var(--muted); font-size:.78rem; font-weight:800; }
    .forum-compose-count.near-limit { color:var(--err); }
    .forum-feed-tools { display:flex; align-items:center; gap:9px; flex-wrap:wrap; margin-bottom:14px; }
    .forum-feed-tools input, .forum-feed-tools select { min-height:42px; }
    .forum-feed-tools input { flex:1 1 210px; }
    .forum-branch-tabs { flex-wrap: nowrap; overflow-x: auto; padding: 3px 1px 10px; scrollbar-width: thin; }
    .forum-branch-tabs .btn { flex: 0 0 auto; }
    .forum-attachment-preview { border:1px dashed var(--bdr); }
    .forum-post-card { transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
    .forum-post-card[hidden] { display:none !important; }
    .student-exam-card[hidden] { display:none !important; }
    @media (max-width: 600px) {
      body.has-student-tools { padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)); }
      body.has-student-tools .support-fab-btn {
        position: fixed !important; right: 12px; bottom: calc(10px + env(safe-area-inset-bottom, 0px));
        width: 50px; height: 50px; overflow: visible !important;
      }
      body.has-student-tools .support-fab-dot { position: absolute; top: -4px; right: -4px; }
      body.has-student-tools .arabic-ai-fab {
        position: fixed !important; left: 12px; bottom: calc(10px + env(safe-area-inset-bottom, 0px));
        max-width: calc(100vw - 88px); height: 50px; padding: 0 11px;
        overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: .76rem;
      }
      body.has-student-tools .support-chat-window,
      body.has-student-tools .arabic-ai-window {
        right: 12px; left: 12px; bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        width: auto; height: min(72vh, calc(100vh - 92px));
        max-height: calc(100dvh - 92px - env(safe-area-inset-bottom, 0px));
      }
      .exam-hub-metrics { grid-template-columns: repeat(3,minmax(0,1fr)); gap:6px; }
      .exam-hub-metric { padding:9px 7px; text-align:center; }
      .exam-hub-metric strong { font-size:1.15rem; }
      .exam-hub-metric span { font-size:.68rem; }
      .exam-player-head { display:block; }
      .exam-progress-wrap { margin-top:14px; }
      .exam-player-actions, .exam-player-actions-group { width:100%; }
      .exam-player-actions > *, .exam-player-actions-group > * { flex:1 1 100%; }
      .exam-question-jump { flex-basis:36px; width:36px; height:36px; }
      .forum-feed-tools { align-items:stretch; }
      .forum-feed-tools > * { width:100%; }
      .forum-compose-tools { align-items:stretch; }
      .forum-compose-tools .btn { width:100%; }
    }
    .kpi-card {
      background: linear-gradient(135deg, #102d39 0%, #16484a 100%);
      color: #fff; border-radius: 20px; padding: 19px;
      display: flex; justify-content: space-between; align-items: center;
      box-shadow: var(--shadow-md);
    }
    .kpi-card.teal-kpi { background: linear-gradient(135deg, #16484a 0%, #1b5b54 100%); }
    .kpi-card.gold-kpi { background: linear-gradient(135deg, #b38b4e 0%, #e1c68e 100%); color: #17383d; }
    .kpi-num { font-size: 1.65rem; font-weight: 900; line-height: 1.1; }
    .kpi-lbl { font-size: 0.86rem; font-weight: 700; opacity: 0.94; margin-top: 4px; }
    .kpi-icon-box {
      width: 48px; height: 48px; border-radius: 15px; background: rgba(255, 255, 255, 0.2);
      display: grid; place-items: center; font-size: 1.25rem; font-weight: 900;
    }

    .progress-layout { display: grid; grid-template-columns: 280px 1fr; gap: 18px; margin-bottom: 18px; }
    @media (max-width: 820px) { .progress-layout { grid-template-columns: 1fr; } }
    .progress-frame {
      background: var(--surface); border: 1.5px solid var(--bdr);
      border-radius: 22px; padding: 18px; text-align: center; box-shadow: var(--shadow-md);
    }
    .teacher-color-meter {
      position: relative; width: 144px; height: 184px; margin: 10px auto;
      border-radius: 16px; overflow: hidden; border: 1.5px solid var(--bdr); background: var(--surface-soft);
    }
    .teacher-color-meter img { width: 100%; height: 100%; object-fit: contain; object-position: center top; display: block; }
    .teacher-color-meter .bw-layer { filter: grayscale(100%) contrast(1.05); }
    .teacher-color-meter .color-reveal { position: absolute; inset: 0; overflow: hidden; transition: clip-path 0.45s ease; }
    .prog-bar-bg { height: 9px; border-radius: 999px; background: var(--surface-soft); overflow: hidden; margin: 10px 0; }
    .prog-bar-fill { height: 100%; background: linear-gradient(90deg, #16484a, #b38b4e); border-radius: 999px; transition: width 0.4s ease; }

    .course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(265px, 1fr)); gap: 16px; }
    .course-card {
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-radius: 22px;
      border: 1.5px solid var(--bdr);
      box-shadow: var(--shadow-md);
      transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
    }
    .course-card:hover {
      transform: translateY(-5px);
      border-color: rgba(179, 139, 78, 0.45);
      box-shadow: 0 20px 44px rgba(16, 45, 57, 0.16);
    }
    .course-banner {
      min-height: 126px;
      background:
        radial-gradient(circle at 82% 20%, rgba(230, 168, 79, 0.22), transparent 6rem),
        linear-gradient(135deg, #16484a 0%, #102d39 58%, #173238 100%);
    }
    .branch-card-link {
      text-decoration: none;
      color: inherit;
      cursor: pointer;
    }
    .branch-card-link:hover {
      transform: translateY(-7px) scale(1.012);
    }
    .branch-teacher-visual {
      position: relative;
      width: 94px;
      height: 112px;
      flex-shrink: 0;
      perspective: 700px;
    }
    .branch-teacher-visual img {
      width: 78px;
      height: 104px;
      object-fit: contain;
      object-position: center bottom;
      border-radius: 14px;
      border: 1.5px solid rgba(255, 255, 255, 0.72);
      background: rgba(255, 255, 255, 0.14);
      animation: branchTeacherFloat 3.8s ease-in-out infinite;
    }
    .branch-held-book {
      position: absolute;
      right: -8px;
      bottom: 4px;
      width: 58px;
      height: 42px;
      padding: 5px 4px;
      border: 1.5px solid rgba(255, 255, 255, 0.82);
      border-radius: 7px 12px 12px 7px;
      background:
        linear-gradient(90deg, rgba(255,255,255,0.28) 49%, transparent 50%),
        linear-gradient(135deg, #e4b85d, #fff3b8);
      color: #16484a;
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", serif;
      font-size: 0.58rem;
      line-height: 1.15;
      text-align: center;
      font-weight: 900;
      box-shadow: 0 8px 18px rgba(4, 45, 43, 0.24);
      transform: rotateY(-10deg) rotateZ(-3deg);
      transform-origin: right bottom;
      animation: branchBookMove 3.8s ease-in-out infinite;
    }
    @keyframes branchTeacherFloat {
      0%, 100% { transform: translateY(0) rotateY(-3deg); }
      50% { transform: translateY(-5px) rotateY(4deg); }
    }
    @keyframes branchBookMove {
      0%, 100% { transform: translateY(0) rotateY(-10deg) rotateZ(-3deg); }
      50% { transform: translateY(-5px) rotateY(5deg) rotateZ(2deg); }
    }
    .branch-book-card {
      display: flex; align-items: center; gap: 10px;
      background: rgba(255, 255, 255, 0.16); border: 1px solid rgba(255, 255, 255, 0.35);
      padding: 7px 11px; border-radius: 14px;
    }
    .branch-book-card img {
      width: 52px; height: 66px; object-fit: contain; object-position: center top;
      background: rgba(255, 255, 255, 0.25); border-radius: 9px; border: 1.5px solid #fff;
    }
    .course-banner {
      min-height: 158px; position: relative; overflow: hidden;
      background: linear-gradient(135deg, #102d39 0%, #1b5b54 100%);
      color: #fff; padding: 17px; display: flex; justify-content: space-between; align-items: flex-end; gap: 10px;
    }
    .course-banner img.book-thumb {
      width: 72px; height: 94px; object-fit: contain; object-position: center top;
      background: rgba(255, 255, 255, 0.22); border-radius: 11px; border: 1.5px solid rgba(255, 255, 255, 0.85); flex-shrink: 0;
    }
    .course-body { padding: 16px; }
    .course-title { font-weight: 900; font-size: 1rem; margin-bottom: 6px; }

    .landing-hero-box { max-width: 1480px; margin: 24px auto 0; padding: 0 16px; }
    .landing-hero-card {
      position: relative; overflow: hidden; padding: 38px;
      display: grid; grid-template-columns: 370px 1fr; gap: 42px; align-items: center;
      min-height: 620px;
      background:
        radial-gradient(circle at 85% 15%, rgba(156, 92, 241, 0.16), transparent 28%),
        linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
    }
    body.dark .landing-hero-card {
      background:
        radial-gradient(circle at 82% 18%, rgba(231, 190, 114, 0.10), transparent 7rem),
        radial-gradient(circle at 68% 64%, rgba(179, 139, 78, 0.08), transparent 18rem),
        linear-gradient(145deg, #102d39 0%, #142a33 52%, #0d2028 100%);
    }
    .landing-hero-card::before {
      content: ""; position: absolute; width: 260px; height: 260px; border-radius: 50%;
      left: -150px; bottom: -170px; border: 36px solid rgba(179, 139, 78, 0.08);
    }
    @media (max-width: 860px) {
      .landing-hero-card { grid-template-columns: 1fr; min-height: auto; padding: 22px; gap: 20px; }
      .hero-teacher-frame { max-width: 380px; width: 100%; margin: 0 auto; }
    }
    .hero-teacher-frame {
      position: relative; z-index: 1;
      background: transparent;
      border-radius: 28px; padding: 10px; display: flex; justify-content: center; align-items: center;
      min-height: 390px; border: 1.5px solid var(--bdr);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), var(--shadow-sm);
      perspective: 900px;
      transform-style: preserve-3d;
      overflow: visible;
    }
    .hero-teacher-frame::before {
      content: "";
      position: absolute;
      left: 23%;
      right: 23%;
      bottom: 11px;
      height: 15px;
      border-radius: 50%;
      background: linear-gradient(90deg, transparent, #45ffc1 22%, #c9ffe8 50%, #45ffc1 78%, transparent);
      box-shadow:
        0 0 8px #45ffc1,
        0 0 18px rgba(69, 255, 193, 0.9),
        0 0 34px rgba(69, 255, 193, 0.55);
      filter: brightness(1.12);
      animation: chinNeonPulse 2.4s ease-in-out infinite;
      pointer-events: none;
    }
    @keyframes chinNeonPulse {
      0%, 100% { opacity: 0.72; filter: brightness(0.88); transform: scaleX(0.92); }
      50% { opacity: 1; filter: brightness(1.35); transform: scaleX(1.06); }
    }
    .hero-teacher-frame img {
      width: 100%; max-height: 390px; object-fit: contain; object-position: center bottom;
      border-radius: 20px; display: block; position: relative; z-index: 1;
      filter: contrast(1.04) saturate(1.08);
      transform: translateZ(18px) translateY(0) rotateY(var(--teacher-tilt-x, 0deg)) rotateX(var(--teacher-tilt-y, 0deg));
      transition: transform 0.18s ease-out, filter 0.25s ease;
      animation: teacherFloat 4.8s ease-in-out infinite;
    }
    .hero-teacher-frame::after {
      content: "";
      position: absolute;
      inset: 18% 8% 10%;
      z-index: 3;
      border-radius: 50%;
      pointer-events: none;
      background: linear-gradient(105deg, transparent 32%, rgba(190,255,230,0.20) 48%, transparent 64%);
      transform: translateX(-130%);
      mix-blend-mode: screen;
      animation: teacherLightSweep 5.2s ease-in-out infinite;
    }
    .hero-teacher-frame:hover img {
      filter: contrast(1.08) saturate(1.16) brightness(1.04);
      transition-duration: 0.12s;
    }
    @keyframes teacherFloat {
      0%, 100% { translate: 0 0; }
      50% { translate: 0 -7px; }
    }
    @keyframes teacherLightSweep {
      0%, 30% { transform: translateX(-130%) rotate(-8deg); opacity: 0; }
      48% { opacity: 0.9; }
      70%, 100% { transform: translateX(130%) rotate(-8deg); opacity: 0; }
    }
    .hero-neon-text {
      position: absolute;
      left: 50%;
      bottom: -29px;
      z-index: 4;
      transform: translateX(-50%) perspective(300px) rotateX(8deg);
      min-width: max-content;
      padding: 5px 14px;
      border: 1px solid rgba(171, 255, 218, 0.78);
      border-radius: 10px;
      background: rgba(3, 61, 55, 0.92);
      color: #baffdf;
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", serif;
      font-size: clamp(0.92rem, 1.7vw, 1.28rem);
      font-weight: 900;
      letter-spacing: 0.5px;
      text-shadow:
        0 0 5px #7fffc4,
        0 0 12px #34f5ae,
        0 0 24px #19c98f;
      box-shadow:
        0 0 12px rgba(52, 255, 185, 0.54),
        inset 0 0 10px rgba(52, 255, 185, 0.24);
      animation: neonTextPulse 2.4s ease-in-out infinite;
    }
    @keyframes neonTextPulse {
      0%, 100% { opacity: 0.82; filter: brightness(0.95); }
      50% { opacity: 1; filter: brightness(1.28); }
    }
    .hero-copy { position: relative; z-index: 1; }
    .hero-eyebrow {
      display: inline-flex; align-items: center; gap: 8px; border-radius: 999px;
      padding: 7px 13px; background: rgba(22, 72, 74, 0.1); color: var(--accent);
      border: 1px solid var(--bdr); font-weight: 900; font-size: 0.84rem;
    }
    .hero-title { font-size: clamp(2rem, 4vw, 3.25rem); line-height: 1.25; font-weight: 900; margin-top: 14px; color: var(--txt); }
    .hero-title span { color: var(--accent); }
    .hero-subtitle { margin-top: 10px; font-size: clamp(1.05rem, 2vw, 1.28rem); color: var(--accent-2); font-weight: 900; }
    .hero-description { max-width: 760px; margin-top: 14px; color: var(--muted); line-height: 1.95; font-size: 0.98rem; }
    .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 22px; }
    .hero-actions .btn { min-width: 190px; padding: 12px 18px; justify-content: center; }
    #startJourneyBtn {
      animation: startCtaPulse 2.4s ease-in-out infinite;
    }
    @keyframes startCtaPulse {
      0%, 100% { transform: translateY(0); box-shadow: 0 10px 24px rgba(95, 99, 8, 0.16); }
      50% { transform: translateY(-4px); box-shadow: 0 16px 34px rgba(212, 167, 44, 0.34); }
    }
    .hero-trust-row { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 18px; margin-top: 18px; }
    .hero-trust-item { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font-size: 0.82rem; font-weight: 800; }
    .hero-trust-icon {
      width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center;
      background: var(--surface); border: 1px solid var(--bdr); color: var(--accent); font-size: 0.75rem;
    }
    .landing-start-section { max-width: 1480px; margin: 22px auto 36px; padding: 0 16px; }
    .landing-feature-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 16px;
    }
    @media (max-width: 760px) { .landing-feature-grid { grid-template-columns: 1fr; } }
    .landing-feature {
      display: flex; align-items: flex-start; gap: 12px; min-height: 118px;
      padding: 18px; border: 1.5px solid var(--bdr); border-radius: 18px;
      background: var(--surface); box-shadow: var(--shadow-sm); text-decoration: none; color: var(--txt);
      transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
    }
    .landing-feature:hover { transform: translateY(-3px); border-color: var(--accent); box-shadow: var(--shadow-md); }
    .landing-feature-icon {
      flex: 0 0 44px; width: 44px; height: 44px; border-radius: 14px;
      display: grid; place-items: center; background: var(--surface-soft); font-size: 1.25rem;
    }
    .landing-feature strong { display: block; color: var(--accent); font-size: 0.98rem; }
    .landing-feature p { margin-top: 3px; color: var(--muted); font-size: 0.82rem; line-height: 1.75; }
    .landing-stats {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;
      max-width: 1480px; margin: 18px auto 0; padding: 0 16px;
    }
    @media (max-width: 760px) { .landing-stats { grid-template-columns: repeat(2, 1fr); } }
    .landing-stat {
      text-align: center; padding: 20px 12px; border-radius: 18px;
      background: var(--surface); border: 1.5px solid var(--bdr); box-shadow: var(--shadow-sm);
    }
    .landing-stat strong {
      display: block; color: var(--accent); font-size: 1.55rem; line-height: 1.2;
      font-weight: 900;
    }
    .landing-stat span { display: block; margin-top: 5px; color: var(--muted); font-size: 0.82rem; font-weight: 800; }
    .landing-journey {
      max-width: 1480px; margin: 22px auto 0; padding: 0 16px;
    }
    .journey-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px;
    }
    @media (max-width: 760px) { .journey-grid { grid-template-columns: 1fr; } }
    .journey-step {
      min-height: 145px; padding: 20px; border-radius: 20px;
      border: 1.5px solid var(--bdr); background: var(--surface); box-shadow: var(--shadow-sm);
      position: relative; overflow: hidden;
    }
    .journey-number {
      width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center;
      background: linear-gradient(135deg, var(--accent-dark), var(--accent-2));
      color: #fff; font-weight: 900; box-shadow: var(--shadow-sm);
    }
    .journey-step h3 { margin-top: 12px; color: var(--accent); font-size: 1rem; }
    .journey-step p { margin-top: 4px; color: var(--muted); font-size: 0.84rem; line-height: 1.75; }
    .landing-cta {
      max-width: 1480px; margin: 22px auto 36px; padding: 0 16px;
    }
    .landing-cta-box {
      border-radius: 24px; padding: 30px;
      background: linear-gradient(135deg, var(--accent-dark), var(--accent-2));
      color: #fff; text-align: center; box-shadow: var(--shadow-md);
    }
    .landing-cta-box h2 { font-size: clamp(1.35rem, 3vw, 2rem); font-weight: 900; }
    .landing-cta-box p { margin: 7px auto 18px; max-width: 650px; opacity: 0.92; font-size: 0.92rem; }

    .split-auth {
      max-width: 1060px; margin: 22px auto; padding: 0 16px;
      display: grid; grid-template-columns: 1fr 1.12fr; gap: 20px; align-items: stretch;
    }
    @media (max-width: 840px) { .split-auth { grid-template-columns: 1fr; } }
    .promo-pane {
      background: linear-gradient(155deg, #102d39 0%, #1b5b54 100%);
      color: #fff; border-radius: 22px; padding: 26px; box-shadow: var(--shadow-md);
      display: flex; flex-direction: column; justify-content: space-between; min-height: 440px;
    }
    .promo-pane.gold-mode { background: linear-gradient(155deg, #b38b4e 0%, #e1c68e 100%); color: #17383d; }
    .promo-img {
      width: 215px; height: 265px; object-fit: contain; object-position: center top;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 16px; border: 1.5px solid rgba(255, 255, 255, 0.65); margin: 14px auto 0; display: block;
    }
    .step-track { height: 7px; background: var(--surface-soft); border-radius: 999px; overflow: hidden; margin-bottom: 14px; }
    .step-fill { height: 100%; background: linear-gradient(90deg, #16484a, #b38b4e); }

    .secure-player-box {
      position: relative; width: 100%; max-width: 920px; aspect-ratio: 16 / 9; margin: 12px auto 0;
      border-radius: 18px; overflow: hidden; background: #000;
      border: 1.5px solid var(--bdr); user-select: none; box-shadow: var(--shadow-md);
    }
    .secure-player-box video, .secure-player-box iframe { width: 100%; height: 100%; min-height: 100%; display: block; border: none; }
    .secure-pdf-box { height: clamp(440px, 72vh, 900px); aspect-ratio: auto; background: #fff; }
    .secure-pdf-box iframe { background: #fff; }
    .player-link-shield {
      position: absolute; top: 0; right: 0; width: 70px; height: 70px;
      z-index: 25; background: transparent;
    }
    .secure-player-box:fullscreen {
      width: 100vw;
      height: 100vh;
      max-width: none;
      border-radius: 0;
      aspect-ratio: auto;
    }
    .player-size-btn {
      position: absolute;
      left: 12px;
      bottom: 12px;
      z-index: 12;
      width: 42px;
      height: 42px;
      border: 1px solid rgba(255,255,255,0.52);
      border-radius: 12px;
      background: rgba(34, 34, 20, 0.82);
      color: #fff;
      cursor: pointer;
      font-size: 1.15rem;
      font-weight: 900;
      backdrop-filter: blur(8px);
    }
    .watermark-layer { position: absolute; inset: 0; pointer-events: none; z-index: 20; overflow: hidden; }
    .watermark-tag {
      position: absolute; right: 8px; bottom: 8px; max-width: calc(100% - 16px);
      padding: 3px 6px; border-radius: 4px; background: rgba(0, 0, 0, 0.42);
      color: rgba(255, 255, 255, 0.68); font-size: clamp(9px, 1.1vw, 12px);
      line-height: 1.35; font-weight: 600; white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis;
    }
    .ticket-img-thumb { max-width: 260px; max-height: 220px; object-fit: contain; border-radius: 12px; border: 1px solid var(--bdr); margin-top: 8px; display: block; }
    .branch-toggle-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; margin: 10px 0; }
    .branch-check-pill {
      display: flex; align-items: center; gap: 6px; padding: 8px 12px;
      border-radius: 11px; background: var(--surface); border: 1px solid var(--bdr);
      font-size: 0.84rem; font-weight: 800; cursor: pointer;
    }
    .branch-check-pill input { width: auto; }
    .q-builder-card { padding: 17px; margin-bottom: 14px; }
    .opt-row { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
    .student-detail-box { padding: 19px; margin-top: 16px; }
    .price-summary-box {
      background: var(--surface-soft);
      border: 1px solid var(--bdr);
      border-radius: 16px;
      padding: 16px;
      margin: 14px 0;
    }

    .site-footer {
      width: 100%;
      margin-top: 40px;
      background:
        radial-gradient(circle at 82% 0%, rgba(179, 139, 78, 0.16), transparent 18rem),
        radial-gradient(circle at 12% 100%, rgba(27, 91, 84, 0.12), transparent 14rem),
        linear-gradient(135deg, #102d39, #16484a 58%, #0e2028);
      color: #ffffff;
      border-top: 1.5px solid rgba(225, 198, 142, 0.28);
      padding: 44px 24px 28px;
      position: relative;
      overflow: hidden;
    }
    .site-footer::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      height: 3px;
      background: linear-gradient(90deg, transparent, #1b5b54, #b38b4e, #1b5b54, transparent);
      box-shadow: 0 0 16px rgba(179, 139, 78, 0.32);
    }
    .footer-inner { max-width: 1180px; margin: 0 auto; }
    .footer-columns {
      display: grid;
      grid-template-columns: 1fr 1fr 1.25fr;
      gap: 30px;
      align-items: start;
      position: relative;
      z-index: 1;
    }
    @media (max-width: 780px) {
      .footer-columns { grid-template-columns: 1fr; text-align: center; }
    }
    .footer-col-title {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
      font-weight: 900;
      font-size: 1.28rem;
      margin-bottom: 12px;
      color: #baf1e6;
    }
    .footer-social-list { display: flex; flex-direction: column; gap: 10px; }
    @media (max-width: 780px) { .footer-social-list { align-items: center; } }
    .social-row-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: #ffffff;
      text-decoration: none;
      font-weight: 800;
      font-size: 0.94rem;
      transition: transform 0.16s ease, color 0.16s ease;
    }
    .social-row-link:hover { transform: translateX(-3px); color: #90caf9; }
    .social-row-link.disabled-link { opacity: 0.45; pointer-events: none; }
    .social-sq-icon {
      width: 24px;
      height: 24px;
      border-radius: 7px;
      display: inline-grid;
      place-items: center;
      font-weight: 900;
      font-size: 0.85rem;
      color: #ffffff;
      flex-shrink: 0;
    }
    .icon-fb { background: #1877f2; }
    .icon-tt { background: #111827; border: 1px solid #374151; }

    .footer-nav-stack {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
    }
    .footer-page-link {
      color: #ffffff;
      text-decoration: none;
      font-weight: 800;
      font-size: 1rem;
      transition: color 0.16s ease;
    }
    .footer-page-link:hover { color: #90caf9; }

    .footer-brand-box {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 7px;
      padding: 16px 18px;
      border-radius: 20px;
      border: 1px solid rgba(225, 198, 142, 0.22);
      background: rgba(255, 255, 255, 0.035);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
    }
    @media (max-width: 780px) {
      .footer-brand-box { align-items: center; }
      .footer-nav-stack { align-items: center; }
    }
    .footer-brand-emblem {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
      font-size: 2.15rem;
      line-height: 1.25;
      font-weight: 900;
      color: #f5e8c6;
      text-shadow: 0 0 18px rgba(225, 198, 142, 0.24);
    }
    .footer-copyright-line {
      font-family: "DecoType Thuluth", "Thuluth", "Aref Ruqaa", "Traditional Arabic", serif;
      font-size: 1.03rem;
      font-weight: 900;
      color: #e1c68e;
    }
    .footer-dev-line {
      font-family: "Cairo", sans-serif;
      font-size: 0.86rem;
      font-weight: 800;
      color: #e1c68e;
      direction: ltr;
      opacity: 0.9;
    }
    .footer-dev-access { position: relative; }
    .footer-dev-trigger {
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .footer-dev-trigger:hover { text-decoration: underline; }
    .footer-admin-menu {
      display: none;
      position: absolute;
      z-index: 90;
      bottom: calc(100% + 9px);
      left: 0;
      min-width: 190px;
      padding: 8px;
      border: 1px solid var(--bdr);
      border-radius: 14px;
      background: var(--surface);
      box-shadow: var(--shadow-lg);
      direction: rtl;
    }
    .footer-admin-menu.open { display: grid; gap: 6px; }
    .footer-admin-menu a {
      padding: 8px 10px;
      border-radius: 9px;
      color: var(--txt);
      text-decoration: none;
      font-size: .82rem;
      font-weight: 800;
    }
    .footer-admin-menu a:hover { background: var(--surface-soft); color: var(--accent); }
    :root {
      --bg: #f2f5fb;
      --surface: #ffffff;
      --surface-soft: #eaf0fa;
      --txt: #18243a;
      --muted: #64748b;
      --accent: #4968e8;
      --accent-dark: #3048b8;
      --accent-2: #43c6b5;
      --err: #dc4560;
      --bdr: rgba(57, 82, 157, 0.16);
      --thuluth-color: rgba(73, 104, 232, 0.04);
      --shadow-sm: 0 8px 22px rgba(36, 55, 107, 0.08);
      --shadow-md: 0 16px 38px rgba(36, 55, 107, 0.11);
      --shadow-lg: 0 24px 60px rgba(36, 55, 107, 0.16);
    }
    body.dark {
      --bg: #101729;
      --surface: #18233a;
      --surface-soft: #202e49;
      --txt: #f1f5ff;
      --muted: #a5b2ca;
      --accent: #8ba0ff;
      --accent-dark: #536be0;
      --accent-2: #5bd8c5;
      --err: #ff8293;
      --bdr: rgba(157, 174, 255, 0.18);
      --thuluth-color: rgba(139, 160, 255, 0.08);
      --shadow-sm: 0 8px 22px rgba(0, 0, 0, 0.22);
      --shadow-md: 0 16px 38px rgba(0, 0, 0, 0.28);
      --shadow-lg: 0 24px 60px rgba(0, 0, 0, 0.38);
    }
    body:not(.dark) {
      background:
        radial-gradient(ellipse at 12% 8%, rgba(108, 132, 255, 0.12), transparent 28rem),
        radial-gradient(ellipse at 88% 40%, rgba(67, 198, 181, 0.10), transparent 26rem),
        linear-gradient(145deg, #f8faff, #edf2fb 62%, #f7f9fd);
    }
    body.dark {
      background:
        radial-gradient(ellipse at 12% 8%, rgba(83, 107, 224, 0.18), transparent 28rem),
        radial-gradient(ellipse at 88% 40%, rgba(67, 198, 181, 0.08), transparent 26rem),
        var(--bg);
    }
    .topbar {
      border-bottom-color: var(--bdr);
      background: color-mix(in srgb, var(--surface) 88%, transparent);
      box-shadow: 0 8px 28px rgba(36, 55, 107, 0.08);
    }
    .brand-logo-badge {
      border-radius: 21px;
      background: linear-gradient(145deg, #3048b8, #4968e8 62%, #43c6b5);
      box-shadow: 0 12px 28px rgba(73, 104, 232, 0.25);
    }
    .card,
    .right-drawer,
    .landing-hero-card,
    .course-card,
    .student-detail-box,
    .q-builder-card,
    .landing-feature,
    .admin-table-wrap,
    .support-chat-window,
    .arabic-ai-window {
      border-color: var(--bdr);
      border-radius: 22px;
      box-shadow: var(--shadow-md);
    }
    .admin-page-head,
    .team-hero,
    .forum-board-hero {
      border-color: rgba(173, 190, 255, 0.28);
      background:
        radial-gradient(circle at 5% 110%, rgba(67, 198, 181, 0.22), transparent 18rem),
        radial-gradient(circle at 92% 0%, rgba(139, 160, 255, 0.22), transparent 18rem),
        linear-gradient(120deg, #182541, #3048a2 58%, #315e8c);
      box-shadow: 0 20px 46px rgba(35, 54, 117, 0.2);
    }
    .site-footer {
      border-top: 1px solid rgba(173, 190, 255, 0.18);
      background: linear-gradient(130deg, #17223b, #253b70 65%, #1c5860);
    }
    body.dark .topbar {
      border-bottom-color: var(--bdr);
      background: rgba(18, 27, 46, 0.9);
    }
    body.dark .btn-blue,
    body.dark .btn-teal {
      background: linear-gradient(135deg, #536be0, #354cae) !important;
    }
    body.dark .btn-gold {
      background: linear-gradient(135deg, #43c6b5, #229c9b) !important;
      color: #082f36 !important;
    }
    body.dark .btn-out {
      background: var(--surface) !important;
      color: var(--txt) !important;
    }
    #adminShell .right-drawer {
      border-color: rgba(173, 190, 255, 0.2);
      background:
        radial-gradient(circle at 100% 0%, rgba(67, 198, 181, 0.16), transparent 14rem),
        linear-gradient(165deg, #17223b, #253b70 66%, #1c5860);
    }
    .admin-shell .kpi-card,
    .team-workspace .kpi-card {
      background: linear-gradient(140deg, #344da9, #347e91);
    }
    .admin-shell .kpi-card.gold-kpi,
    .team-workspace .kpi-card.gold-kpi {
      background: linear-gradient(140deg, #277e82, #43b7ad);
    }
    .footer-dev-line { color: rgba(241, 245, 255, 0.74); }
    .footer-dev-trigger {
      color: #8de8da;
      border: 0 !important;
      border-radius: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      text-shadow: none !important;
      transition: none !important;
    }
    .footer-dev-trigger:hover {
      color: #b9fff4;
      text-decoration: underline;
      transform: none !important;
      animation: none !important;
    }
    body button:not(.footer-dev-trigger),
    body .btn:not(.footer-dev-trigger) {
      position: relative;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.2) !important;
      border-radius: 999px !important;
      background: linear-gradient(135deg, #4968e8, #3048b8) !important;
      color: #fff !important;
      box-shadow: 0 4px 0 #263b9a, 0 10px 22px rgba(57, 79, 181, 0.24) !important;
      text-shadow: none !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease !important;
    }
    body .btn-out:not(.footer-dev-trigger) {
      border-color: var(--bdr) !important;
      background: var(--surface) !important;
      color: var(--txt) !important;
      box-shadow: var(--shadow-sm) !important;
    }
    body .btn-red:not(.footer-dev-trigger) {
      background: linear-gradient(135deg, #f06b7d, #cf3455) !important;
      box-shadow: 0 4px 0 #a82743, 0 10px 20px rgba(207, 52, 85, 0.24) !important;
    }
    body .btn-gold:not(.footer-dev-trigger) {
      background: linear-gradient(135deg, #43c6b5, #229c9b) !important;
      color: #082f36 !important;
      box-shadow: 0 4px 0 #16786f, 0 10px 20px rgba(34, 156, 155, 0.24) !important;
    }
    body button:not(.footer-dev-trigger):not(:disabled):hover,
    body .btn:not(.footer-dev-trigger):hover {
      animation: buttonHoverMotion 0.34s cubic-bezier(0.2, 0.8, 0.25, 1) both;
      filter: brightness(1.08);
      box-shadow: 0 5px 0 #263b9a, 0 15px 28px rgba(57, 79, 181, 0.3) !important;
    }
    body .btn-red:not(.footer-dev-trigger):hover {
      box-shadow: 0 5px 0 #a82743, 0 15px 28px rgba(207, 52, 85, 0.3) !important;
    }
    body .btn-gold:not(.footer-dev-trigger):hover {
      box-shadow: 0 5px 0 #16786f, 0 15px 28px rgba(34, 156, 155, 0.3) !important;
    }
    body button:not(.footer-dev-trigger):not(:disabled):active,
    body .btn:not(.footer-dev-trigger):active {
      transform: translateY(1px) scale(0.97) !important;
      filter: brightness(0.96);
    }
    @keyframes buttonHoverMotion {
      0% { transform: translateY(0) scale(1); }
      55% { transform: translateY(-5px) scale(1.035); }
      100% { transform: translateY(-2px) scale(1.015); }
    }
    body button:focus-visible,
    body .btn:focus-visible {
      outline: 3px solid var(--accent-2);
      outline-offset: 3px;
    }
    body input:not([type="checkbox"]):not([type="radio"]):not([type="file"]),
    body select,
    body textarea {
      border-color: var(--bdr);
      border-radius: 12px;
    }
    body input:focus,
    body select:focus,
    body textarea:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent);
    }
    @media (prefers-reduced-motion: reduce) {
      body button:not(.footer-dev-trigger):hover,
      body .btn:not(.footer-dev-trigger):hover { animation: none; }
    }
  </style>
</head>
<body class="${showArabicAssistant ? "has-student-tools" : ""}">
  <div id="screenBlackoutGuard" aria-hidden="true"></div>
  <div class="page-loading-overlay" id="pageLoadingOverlay" aria-hidden="true">
    <div class="pl" role="status" aria-live="polite">
      ${Array.from({ length: 12 }, (_, index) => `<div class="pl__dot" style="--angle:${-index * 30}deg;--reverse-angle:${index * 30}deg;--delay:${-index / 6}s" aria-hidden="true"></div>`).join("")}
      <div class="pl__text">جاري التحميل...</div>
    </div>
  </div>
  ${showFloatingJakhWord ? `
    <div id="thuluthBg" aria-label="العناصر المتحركة">
      <div class="thuluth-word-wrap" id="thuluthWordWrap">
        <button type="button" class="thuluth-phrase" id="thuluthScreamer" aria-label="أنت جخ">أنت جخ</button>
        <button type="button" class="thuluth-close-btn" id="thuluthCloseBtn" aria-label="إخفاء كلمة أنت جخ">×</button>
      </div>
    </div>
  ` : ""}
  <div class="jakh-booking-modal" id="jakhBookingModal" role="dialog" aria-modal="true" aria-labelledby="jakhBookingTitle">
    <div class="jakh-booking-card">
      <button type="button" class="jakh-booking-close" id="jakhBookingClose" aria-label="إغلاق">×</button>
      <div class="jakh-booking-icon">🎓</div>
      <h2 id="jakhBookingTitle" style="font-size:1.35rem;font-weight:900;color:var(--accent);">جاهز تبدأ رحلتك معنا؟</h2>
      <p style="margin-top:8px;color:var(--muted);line-height:1.9;font-size:0.92rem;">
        احجز مكانك في منصة محمد يوسف وابدأ تعلم اللغة العربية بخطة واضحة، شرح منظم، متابعة مستمرة، ونتائج أقوى.
      </p>
      <div class="jakh-booking-actions">
        <a class="btn btn-blue" href="/student?tab=register&step=1">إنشاء حساب وحجز مكان</a>
        <a class="btn btn-teal" id="jakhWhatsAppBooking" href="#" target="_blank" rel="noopener">الحجز عبر واتساب</a>
      </div>
    </div>
  </div>
  <div class="jakh-prayer-modal" id="jakhPrayerModal" role="dialog" aria-modal="true" aria-labelledby="jakhPrayerTitle">
    <div class="jakh-prayer-arch">
      <button type="button" class="jakh-prayer-close" id="jakhPrayerClose" aria-label="إغلاق الدعاء" style="position:absolute;top:24px;left:28px;">×</button>
      <span class="pill pill-ok" style="margin-bottom:10px;">دعاء المذاكرة والتوفيق</span>
      <h2 id="jakhPrayerTitle" class="jakh-prayer-text">
        اللهم فهمني كما فهمت داود وسليمان، واعني في المذاكرة
      </h2>
      <div class="jakh-prayer-actions">
        <button type="button" class="jakh-prayer-hide" id="jakhPrayerHide">اخفاء الدعاء الآن</button>
      </div>
    </div>
    ${aiExamReminder ? `
      <div class="jakh-prayer-modal" id="examReminderModal" role="dialog" aria-modal="true" aria-labelledby="examReminderTitle">
        <div class="jakh-prayer-arch" style="min-height:290px;">
          <button type="button" class="jakh-prayer-close" id="examReminderClose" aria-label="إغلاق" style="position:absolute;top:24px;left:28px;">×</button>
          <div class="thuluth-phrase" style="position:relative;left:auto;top:auto;animation:jakhWordGlow 2.2s ease-in-out infinite alternate;margin-bottom:10px;">أنت جخ</div>
          <h2 id="examReminderTitle" class="jakh-prayer-text" style="font-size:1.42rem;">روح حل الامتحان ياجخ</h2>
          <p class="muted" style="margin-top:8px;line-height:1.9;">${esc(aiExamReminder.title)}</p>
          <div class="jakh-prayer-actions">
            <a class="btn btn-blue" id="examReminderGo" href="${esc(aiExamReminder.href)}">نعم، روح الامتحان</a>
            <button type="button" class="jakh-prayer-hide" id="examReminderLater">لاحقاً</button>
          </div>
        </div>
      </div>
    ` : ""}
  </div>

  ${showSupportWidget ? `
    <button type="button" class="support-fab-btn" id="supportFabBtn" title="الدعم الفني" aria-label="الدعم الفني">
      <span class="support-fab-icon">🎧</span>
      <span class="support-fab-dot hidden-badge" id="supportChatBadge">0</span>
    </button>

    <div class="support-chat-window" id="supportChatWindow" role="dialog" aria-label="الدعم الفني">
      <div class="support-chat-header">
        <div>
          <div style="font-weight:900; font-size:1rem;">الدعم الفني لمستر محمد يوسف</div>
          <div style="font-size:0.76rem; opacity:0.94;">مساعد فني مباشر • ${PLATFORM_NAME}</div>
        </div>
        <button type="button" class="support-chat-close" id="supportCloseBtn">✕</button>
      </div>
      <div class="support-office-status" id="supportOfficeStatus">أوقات العمل من 10 صباحاً إلى 7 مساءً</div>

      <div class="support-chat-body" id="supportChatBody"></div>

      <div class="support-name-box" id="supportNameBox">
        <input type="text" id="supportVisitorNameInput" placeholder="ضع اسمك هنا..." value="${esc(defaultChatName)}" style="flex:1; padding:9px 12px; font-size:0.88rem;" />
        <button type="button" class="btn btn-blue btn-sm" id="supportSaveNameBtn">تأكيد الاسم</button>
      </div>

      <form class="support-composer-wrap" id="supportChatForm" style="display:none;">
        <div class="support-img-chip" id="supportImgChip">
          <span id="supportImgName">صورة مرفقة</span>
          <button type="button" class="btn btn-red btn-sm" style="padding:3px 9px; font-size:0.75rem;" id="supportClearImgBtn">إزالة</button>
        </div>
        <div class="support-composer-row">
          <button type="button" class="plus-attach-btn" id="supportPlusBtn" title="إرفاق صورة واحدة">+</button>
          <input type="file" id="supportSingleImageFile" accept="image/jpeg,image/png,image/webp,image/gif" style="display:none;" />
          <input type="text" id="supportMsgInput" placeholder="اكتب رسالتك أو سؤالك..." style="flex:1; padding:10px 12px; font-size:0.88rem;" />
          <button type="submit" class="btn btn-blue btn-sm" style="padding:10px 15px;">إرسال</button>
        </div>
      </form>
    </div>
  ` : ""}

  ${showArabicAssistant ? `
    <button type="button" class="arabic-ai-fab" id="arabicAiFab" aria-label="مساعد الطلاب الذكي">📘 مساعد الطلاب الذكي</button>
    <div class="arabic-ai-window" id="arabicAiWindow" role="dialog" aria-label="مساعد الطلاب الذكي">
      <div class="arabic-ai-header">
        <div>
          <strong>مساعد الطلاب الذكي</strong>
          <div style="font-size:0.74rem;opacity:0.88;">المساعد الذكي • متاح للمشتركين وطلاب السنتر</div>
        </div>
        <button type="button" class="support-chat-close" id="arabicAiClose" aria-label="إغلاق">×</button>
      </div>
      ${canUseArabicTutor ? `
        <div class="arabic-ai-body" id="arabicAiBody">
          <div class="arabic-ai-bubble">أهلاً يا ${esc(defaultChatName || "بطل")}، ابعت سؤالك أو صورة المسألة وسأرد عليك بالشرح والخطوات.</div>
          <div class="arabic-ai-bubble" id="arabicAiUsage" aria-live="polite">الأسئلة مفتوحة، بحد أقصى 200 كلمة للسؤال. يمكنك إرسال 3 صور كل 20 ساعة.</div>
        </div>
        <form class="arabic-ai-form" id="arabicAiForm">
          <div style="flex:1;min-width:0;">
            <textarea id="arabicAiInput" rows="2" maxlength="10000" placeholder="اكتب سؤالك بالعربية (حتى 200 كلمة)..." autocomplete="off" style="width:100%;min-height:44px;max-height:110px;"></textarea>
            <small id="arabicAiWordCount" class="muted">0 / ${MAX_TUTOR_QUESTION_WORDS} كلمة</small>
          </div>
          <input type="file" id="arabicAiImage" accept="image/*" style="display:none;" />
          <button type="button" class="btn btn-out btn-sm" id="arabicAiImageBtn" title="إرفاق صورة">📷</button>
          <button type="submit" class="btn btn-blue btn-sm">إرسال</button>
        </form>
      ` : `
        <div class="arabic-ai-body">
          <div class="arabic-ai-bubble">المساعد الذكي مغلق حتى تفعيل فرع واحد على الأقل. أدخل كود التفعيل لفتحه.</div>
          <a class="btn btn-teal" href="/student?section=codes" style="margin-top:10px;">تفعيل فرع</a>
        </div>
      `}
    </div>
  ` : ""}

  <div class="page-layer">
    <header class="topbar">
      <div class="brand-box">
        <div class="brand-logo-badge"><img src="${PLATFORM_LOGO}" alt="شعار ${PLATFORM_NAME}" /></div>
        <div>
          <div class="brand-thuluth-name" style="font-weight:900; color:var(--accent);">${PLATFORM_NAME}</div>
          <div class="muted" style="font-size:0.78rem; font-weight:700;">اللغة العربية للثانوية الأزهرية (خبرة 30 عاماً)</div>
        </div>
      </div>

      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        ${(student || isStaff) ? `
          <div class="notif-bell-wrap">
            <button type="button" class="blue-bell-btn ${academicUnreadCount > 0 ? "has-alert" : ""}" id="yellowNotifBellBtn" title="الإشعارات" aria-label="الإشعارات">
              <span>🔔</span>
              <span class="bell-badge-num ${academicUnreadCount > 0 ? "" : "hidden-badge"}" id="yellowBellBadge">${academicUnreadCount}</span>
            </button>
            <div class="notif-popover" id="yellowNotifPopover">
              <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--bdr); padding-bottom:8px;">
                <strong style="font-size:0.92rem;">الإشعارات</strong>
                <span class="pill pill-warn">${isStaff ? "رسائل الطلاب" : "الدعم الفني والمنتدى"}</span>
              </div>
              <div id="yellowNotifList"></div>
            </div>
          </div>
        ` : ""}

        <label class="mode-switch" title="تبديل الوضع النهاري والليلي">
          <input type="checkbox" id="themeToggle" />
          <span class="mode-track"></span>
          <span class="mode-text" id="themeLabelText">نهار</span>
        </label>
        <a class="btn btn-out btn-sm" href="/">الرئيسية</a>
        <a class="btn btn-out btn-sm" href="/student?tab=login">بوابة الطالب</a>
        ${(student || isStaff) ? `<a class="btn btn-red btn-sm" href="/logout">خروج</a>` : ""}
      </div>
    </header>

    <div class="inline-dua-banner dua-done" id="inlineDuaBanner">
      <div class="inline-dua-left">
        <img class="inline-dua-avatar" src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" onerror="this.style.display='none';" />
        <div>
          <div class="inline-dua-text">اللهم فهمني كما فهمت داوود وسليمان</div>
          <div class="inline-dua-sub">دعاء البداية • ${PLATFORM_NAME} — معلم أول اللغة العربية الأزهرية</div>
        </div>
      </div>
      <button type="button" class="btn btn-out btn-sm" style="color:var(--txt);" id="hideDuaBtn">إخفاء</button>
    </div>

    ${hasNotice ? `
      <div class="glow-notice-wrap">
        <div class="glow-notice-box" style="${settings.global_notice_height ? `height:${Math.max(80, Math.min(800, Number(settings.global_notice_height)))}px; overflow:auto;` : ""}">
          <span>📢</span>
          <div style="flex:1; white-space:pre-wrap;">${esc(settings.global_notice)}</div>
          ${settings.global_notice_image ? `<img src="${esc(settings.global_notice_image)}" alt="صورة الإشعار" style="max-height:${settings.global_notice_height ? `${Math.max(60, Math.min(760, Number(settings.global_notice_height) - 24))}px` : "240px"}; max-width:100%; object-fit:contain; border-radius:12px;" />` : ""}
          <button type="button" class="btn btn-out btn-sm" aria-label="إخفاء الإشعار" id="hideGlobalNoticeBtn">×</button>
        </div>
      </div>
    ` : ""}

    ${bodyHtml}

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-columns">
          <div>
            <div class="footer-col-title">السوشيال ميديا</div>
            <div class="footer-social-list">
              <a class="social-row-link ${fbHref ? "" : "disabled-link"}" ${fbHref ? `href="${esc(fbHref)}" target="_blank" rel="noopener"` : `href="javascript:void(0)"`}>
                <span class="social-sq-icon icon-fb">f</span>
                <span>فيسبوك</span>
              </a>
              <a class="social-row-link ${ttHref ? "" : "disabled-link"}" ${ttHref ? `href="${esc(ttHref)}" target="_blank" rel="noopener"` : `href="javascript:void(0)"`}>
                <span class="social-sq-icon icon-tt">♪</span>
                <span>تيك توك</span>
              </a>
            </div>
          </div>

          <div class="footer-nav-stack">
            <div class="footer-col-title">روابط مهمة</div>
            <a class="footer-page-link" href="/about">من نحن</a>
            <a class="footer-page-link" href="/privacy" target="_blank" rel="noopener">سياسة الخصوصية</a>
          </div>

          <div class="footer-brand-box">
            <div class="footer-brand-emblem">${PLATFORM_NAME}</div>
            <div class="footer-copyright-line">جميع الحقوق محفوظة © 2026</div>
            <div class="footer-dev-access">
              <div class="footer-dev-line">&lt;Developed by="<button type="button" class="footer-dev-trigger" id="footerAdminToggleBtn" aria-haspopup="true" aria-expanded="false">MOAZ</button>"</div>
              <div class="footer-admin-menu" id="footerAdminMenu" aria-label="تسجيل دخول الإدارة">
                <a href="/admin">تسجيل دخول الأدمن</a>
                <a href="/team">تسجيل دخول التيم</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>

  <script>
    (function setupStudentPageLoader() {
      const overlay = document.getElementById("pageLoadingOverlay");
      if (!overlay) return;

      const storageKey = "studentPageLoadingStartedAt";
      const duration = 2000;
      let hideTimer = 0;
      function showLoader() {
        overlay.classList.add("is-visible");
        overlay.setAttribute("aria-hidden", "false");
      }
      function hideLoader() {
        window.clearTimeout(hideTimer);
        hideTimer = 0;
        overlay.classList.remove("is-visible");
        overlay.setAttribute("aria-hidden", "true");
      }
      function startLoader(time = duration) {
        window.clearTimeout(hideTimer);
        showLoader();
        hideTimer = window.setTimeout(hideLoader, time);
      }
      function markNavigation() {
        try {
          sessionStorage.setItem(storageKey, String(Date.now()));
        } catch (error) {
          console.error("تعذر حفظ حالة التحميل قبل الانتقال.", error);
        }
        startLoader();
      }
      window.startPageNavigationLoader = markNavigation;

      try {
        const startedAt = Number(sessionStorage.getItem(storageKey));
        if (Number.isFinite(startedAt) && startedAt > 0) {
          const remaining = duration - Math.max(0, Date.now() - startedAt);
          sessionStorage.removeItem(storageKey);
          if (remaining > 0) {
            startLoader(remaining);
          }
        }
      } catch (error) {
        console.error("تعذر استعادة حالة التحميل.", error);
      }

      window.addEventListener("pageshow", function (event) {
        if (!event.persisted) return;
        try {
          sessionStorage.removeItem(storageKey);
        } catch (error) {
          console.error("تعذر مسح حالة التحميل بعد الرجوع للصفحة.", error);
        }
        startLoader();
      });
      if (typeof performance.getEntriesByType === "function" &&
          performance.getEntriesByType("navigation")[0]?.type === "back_forward") {
        startLoader();
      }

      document.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest("a[href]");
        if (!(link instanceof HTMLAnchorElement) || link.target && link.target !== "_self" || link.hasAttribute("download")) return;

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin ||
            (destination.pathname === window.location.pathname && destination.search === window.location.search)) return;

        markNavigation();
      });

      document.addEventListener("submit", function (event) {
        if (event.defaultPrevented || !(event.target instanceof HTMLFormElement)) return;
        const form = event.target;
        if (form.method.toLowerCase() === "dialog" || form.target && form.target !== "_self") return;
        const destination = new URL(form.action || window.location.href, window.location.href);
        if (destination.origin === window.location.origin) markNavigation();
      });
    })();

    document.addEventListener("input", function (event) {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.matches('input[name="center_code"], input[name="student_code"]')) return;
      const raw = input.value.trim().toUpperCase().replace(/\s+/g, "");
      if (!raw) return;
      if (raw === "M" || /^MY\d{0,3}$/.test(raw) || /^MO\d*$/.test(raw)) {
        input.value = raw;
        return;
      }
      const digits = (raw.startsWith("MY") ? raw.slice(2) : raw.replace(/^MO/i, ""))
        .replace(/\D/g, "")
        .slice(0, 3);
      input.value = "MY" + digits;
    });

    (function setupTeacherMotion() {
      const frame = document.querySelector(".hero-teacher-frame");
      const image = frame?.querySelector("img");
      if (!frame || !image) return;

      frame.addEventListener("mousemove", function (event) {
        const rect = frame.getBoundingRect?.() || frame.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        image.style.setProperty("--teacher-tilt-x", (x * 8).toFixed(2) + "deg");
        image.style.setProperty("--teacher-tilt-y", (-y * 6).toFixed(2) + "deg");
      });
      frame.addEventListener("mouseleave", function () {
        image.style.setProperty("--teacher-tilt-x", "0deg");
        image.style.setProperty("--teacher-tilt-y", "0deg");
      });
    })();

    (function setupForumReplyAttachments() {
      document.querySelectorAll(".forum-reply-form").forEach(function (form) {
        const imageInput = form.querySelector(".forum-reply-image-file");
        const audioInput = form.querySelector(".forum-reply-audio-file");
        const imageField = form.querySelector('input[name="reply_image_url"], input[name="image_url"]');
        const audioField = form.querySelector('input[name="reply_audio_url"], input[name="audio_url"]');
        const recordButton = form.querySelector(".forum-reply-record");
        const submitButton = form.querySelector('button[type="submit"]');
        const imageRemoveField = form.querySelector('input[name="remove_reply_image"]');
        const audioRemoveField = form.querySelector('input[name="remove_reply_audio"]');
        let recorder = null;
        let recordingChunks = [];

        function addPicker(input, labelText) {
          if (!input) return null;
          input.style.display = "none";
          const button = document.createElement("button");
          button.type = "button";
          button.className = "forum-attachment-picker";
          button.textContent = labelText;
          button.addEventListener("click", function () { input.click(); });
          input.parentNode.insertBefore(button, input);
          return button;
        }

        const imagePicker = addPicker(imageInput, "🖼️ اختيار صورة");
        const audioPicker = addPicker(audioInput, "🎵 اختيار ملف صوتي");
        const preview = document.createElement("div");
        preview.className = "forum-attachment-preview";
        const imagePreview = document.createElement("img");
        imagePreview.className = "ticket-img-thumb";
        imagePreview.alt = "معاينة الصورة المرفقة";
        imagePreview.style.display = "none";
        const audioPreview = document.createElement("audio");
        audioPreview.controls = true;
        audioPreview.style.display = "none";
        const previewStatus = document.createElement("span");
        previewStatus.className = "forum-recording-status";
        const removePendingButton = document.createElement("button");
        removePendingButton.type = "button";
        removePendingButton.className = "btn btn-red btn-sm";
        removePendingButton.textContent = "إزالة المرفق";
        preview.append(imagePreview, audioPreview, previewStatus, removePendingButton);
        if (submitButton) form.insertBefore(preview, submitButton);
        else form.appendChild(preview);

        function showPreview(kind, source, message) {
          preview.classList.add("visible");
          removePendingButton.style.display = "";
          if (kind === "image") {
            imagePreview.src = source;
            imagePreview.style.display = "block";
            audioPreview.style.display = "none";
          } else {
            audioPreview.src = source;
            audioPreview.style.display = "block";
            imagePreview.style.display = "none";
          }
          previewStatus.textContent = message;
        }

        function clearPreview() {
          preview.classList.remove("visible");
          imagePreview.removeAttribute("src");
          audioPreview.removeAttribute("src");
          imagePreview.style.display = "none";
          audioPreview.style.display = "none";
          previewStatus.textContent = "";
        }

        const removeCurrentAudioButton = form.dataset.hasAudio === "true"
          ? document.createElement("button")
          : null;
        if (removeCurrentAudioButton) {
          removeCurrentAudioButton.type = "button";
          removeCurrentAudioButton.className = "btn btn-red btn-sm";
          removeCurrentAudioButton.textContent = "حذف التسجيل الحالي";
          form.insertBefore(removeCurrentAudioButton, preview);
          removeCurrentAudioButton.addEventListener("click", function () {
            if (audioField) audioField.value = "";
            if (audioRemoveField) audioRemoveField.value = "yes";
            if (audioInput) audioInput.value = "";
            clearPreview();
            preview.classList.add("visible");
            previewStatus.textContent = "سيُحذف التسجيل الحالي عند حفظ الرد.";
            removePendingButton.style.display = "none";
          });
        }
        const removeCurrentImageButton = form.dataset.hasImage === "true"
          ? document.createElement("button")
          : null;
        if (removeCurrentImageButton) {
          removeCurrentImageButton.type = "button";
          removeCurrentImageButton.className = "btn btn-red btn-sm";
          removeCurrentImageButton.textContent = "حذف الصورة الحالية";
          form.insertBefore(removeCurrentImageButton, preview);
          removeCurrentImageButton.addEventListener("click", function () {
            if (imageField) imageField.value = "";
            if (imageRemoveField) imageRemoveField.value = "yes";
            if (imageInput) imageInput.value = "";
            clearPreview();
            preview.classList.add("visible");
            previewStatus.textContent = "ستُحذف الصورة الحالية عند حفظ الرد.";
            removePendingButton.style.display = "none";
          });
        }

        removePendingButton.addEventListener("click", function () {
          if (imageField) imageField.value = "";
          if (audioField) audioField.value = "";
          if (imageInput) imageInput.value = "";
          if (audioInput) audioInput.value = "";
          if (imageRemoveField) imageRemoveField.value = "";
          if (audioRemoveField) audioRemoveField.value = "";
          removePendingButton.style.display = "";
          clearPreview();
        });

        imageInput?.addEventListener("change", function () {
          const file = imageInput.files && imageInput.files[0];
          if (!file) return;
          if (file.size > 450 * 1024) {
            alert("حجم صورة الرد يجب ألا يتجاوز 450 كيلوبايت.");
            imageInput.value = "";
            return;
          }
          const reader = new FileReader();
          reader.onload = function () {
            const result = String(reader.result || "");
            if (imageField) imageField.value = result;
            if (imageRemoveField) imageRemoveField.value = "";
            showPreview("image", result, "الصورة جاهزة للإرسال مع الرد.");
          };
          reader.readAsDataURL(file);
        });

        audioInput?.addEventListener("change", function () {
          const file = audioInput.files && audioInput.files[0];
          if (!file) return;
          if (!/^audio\//i.test(file.type) && !/\.(mp3|m4a|aac|wav|ogg|webm|mpeg|mp4)$/i.test(file.name)) {
            alert("يرجى اختيار ملف صوتي فقط.");
            audioInput.value = "";
            return;
          }
          if (file.size > 650 * 1024) {
            alert("حجم ملف الصوت يجب ألا يتجاوز 650 كيلوبايت.");
            audioInput.value = "";
            return;
          }
          const reader = new FileReader();
          reader.onload = function () {
            const result = String(reader.result || "");
            if (audioField) audioField.value = result;
            if (audioRemoveField) audioRemoveField.value = "";
            showPreview("audio", result, "ملف الصوت جاهز للإرسال مع الرد.");
          };
          reader.readAsDataURL(file);
        });

        recordButton?.addEventListener("click", async function () {
          if (recorder && recorder.state === "recording") {
            recorder.pause();
            recordButton.textContent = "▶️ كمل التسجيل";
            previewStatus.textContent = "التسجيل متوقف مؤقتاً؛ اضغط «كمل التسجيل» أو أوقفه للمعاينة.";
            return;
          }
          if (recorder && recorder.state === "paused") {
            recorder.resume();
            recordButton.textContent = "⏸ إيقاف مؤقت";
            previewStatus.textContent = "جارٍ تسجيل الرد الصوتي...";
            return;
          }
          if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
            alert("تسجيل الصوت غير مدعوم في هذا المتصفح.");
            return;
          }
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const supportedMime = [
              "audio/webm;codecs=opus",
              "audio/webm",
              "audio/ogg;codecs=opus",
              "audio/mp4"
            ].find(function (mime) { return MediaRecorder.isTypeSupported ? MediaRecorder.isTypeSupported(mime) : mime === "audio/webm"; });
            recorder = supportedMime ? new MediaRecorder(stream, { mimeType: supportedMime }) : new MediaRecorder(stream);
            recordingChunks = [];
            recorder.addEventListener("dataavailable", function (event) {
              if (event.data.size) recordingChunks.push(event.data);
            });
            recorder.addEventListener("stop", function () {
              stream.getTracks().forEach(function (track) { track.stop(); });
              const audioBlob = new Blob(recordingChunks, { type: recorder.mimeType || "audio/webm" });
              if (recordButton) recordButton.textContent = "🎙️ تسجيل بديل";
              if (audioBlob.size > 650 * 1024) {
                alert("حجم التسجيل تجاوز الحد المسموح. سجّل مقطعاً أقصر.");
                return;
              }
              const reader = new FileReader();
              reader.onload = function () {
                const result = String(reader.result || "");
                if (audioField) audioField.value = result;
                if (audioRemoveField) audioRemoveField.value = "";
                showPreview("audio", result, "التسجيل جاهز للإرسال مع الرد.");
              };
              reader.readAsDataURL(audioBlob);
            });
            recorder.start();
            recordButton.textContent = "⏸ إيقاف مؤقت";
            let stopButton = form.querySelector(".forum-reply-stop-record");
            if (!stopButton) {
              stopButton = document.createElement("button");
              stopButton.type = "button";
              stopButton.className = "btn btn-red btn-sm forum-reply-stop-record";
              stopButton.textContent = "⏹ إنهاء ومعاينة";
              form.insertBefore(stopButton, recordButton.nextSibling);
              stopButton.addEventListener("click", function () {
                if (recorder && recorder.state !== "inactive") recorder.stop();
                stopButton.remove();
              });
            }
            showPreview("audio", "", "جارٍ تسجيل الرد الصوتي...");
            audioPreview.style.display = "none";
          } catch (error) {
            alert("تعذر بدء التسجيل. تأكد من السماح باستخدام الميكروفون.");
          }
        });

        imagePicker?.setAttribute("aria-label", "اختيار صورة وإظهار معاينتها قبل الإرسال");
        audioPicker?.setAttribute("aria-label", "اختيار ملف صوتي وإظهار معاينته قبل الإرسال");
        form.addEventListener("submit", function (event) {
          if (recorder && recorder.state !== "inactive") {
            event.preventDefault();
            alert("أنه التسجيل الصوتي أولاً حتى تسمع المعاينة قبل الإرسال.");
          }
        });
      });
    })();

    (function setupStyledFilePickers() {
      document.querySelectorAll('input[type="file"]').forEach(function (input) {
        if (input.style.display === "none" || input.closest(".forum-reply-form")) return;
        input.style.display = "none";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "forum-attachment-picker";
        button.textContent = input.accept && input.accept.includes("image")
          ? "🖼️ اختيار صورة"
          : input.accept && input.accept.includes("audio")
            ? "🎵 اختيار تسجيل"
            : "📎 اختيار ملف";
        button.addEventListener("click", function () { input.click(); });
        input.parentNode.insertBefore(button, input);
      });
    })();

    document.getElementById("hideGlobalNoticeBtn")?.addEventListener("click", function () {
      document.querySelector(".glow-notice-wrap")?.remove();
    });

    (function setupArabicAiAssistant() {
      const fab = document.getElementById("arabicAiFab");
      const win = document.getElementById("arabicAiWindow");
      const close = document.getElementById("arabicAiClose");
      const supportWindow = document.getElementById("supportChatWindow");
      const form = document.getElementById("arabicAiForm");
      const input = document.getElementById("arabicAiInput");
      const imageInput = document.getElementById("arabicAiImage");
      const imageButton = document.getElementById("arabicAiImageBtn");
      const body = document.getElementById("arabicAiBody");
      const usageStatus = document.getElementById("arabicAiUsage");
      const wordCountStatus = document.getElementById("arabicAiWordCount");
      if (!fab || !win) return;
      const maxQuestionWords = ${MAX_TUTOR_QUESTION_WORDS};

      function countWords(text) {
        return String(text || "").trim().split(/\\s+/u).filter(Boolean).length;
      }

      input.addEventListener("input", function () {
        const words = countWords(input.value);
        if (wordCountStatus) {
          wordCountStatus.textContent = words + " / " + maxQuestionWords + " كلمة";
          wordCountStatus.style.color = words > maxQuestionWords ? "#dc2626" : "";
        }
      });

      function addBubble(text, isUser) {
        const bubble = document.createElement("div");
        bubble.className = "arabic-ai-bubble" + (isUser ? " user" : "");
        bubble.textContent = text;
        body.appendChild(bubble);
        body.scrollTop = body.scrollHeight;
      }

      fab.addEventListener("click", function () {
        supportWindow?.classList.remove("open");
        win.classList.toggle("open");
        if (win.classList.contains("open")) input?.focus();
      });
      close?.addEventListener("click", function () { win.classList.remove("open"); });
      if (!form || !input || !body) return;
      let imageData = "";
      imageButton?.addEventListener("click", function () { imageInput?.click(); });
      imageInput?.addEventListener("change", function () {
        const file = imageInput.files && imageInput.files[0];
        if (!file) return;
        if (file.size > ${MAX_IMAGE_BYTES}) {
          alert("حجم الصورة يجب ألا يتجاوز 4 ميجابايت.");
          imageInput.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = function () {
          imageData = String(reader.result || "");
          imageButton.textContent = "✓";
          imageButton.title = "تم إرفاق الصورة";
        };
        reader.readAsDataURL(file);
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const text = input.value.trim();
        if (!text && !imageData) return;
        if (countWords(text) > maxQuestionWords) {
          addBubble("السؤال أطول من الحد. اختصره إلى " + maxQuestionWords + " كلمة أو أقل.", false);
          return;
        }
        addBubble(text || "صورة مرفقة", true);
        const submittedImage = imageData;
        imageData = "";
        imageInput.value = "";
        imageButton.textContent = "📷";
        imageButton.title = "إرفاق صورة";
        input.value = "";
        addBubble("جارٍ التحليل وكتابة الخطوات...", false);
        fetch("/api/student/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: text, image_data: submittedImage })
        })
          .then(function (res) { return res.json(); })
          .then(function (data) {
            body.querySelector(".arabic-ai-bubble:last-child")?.remove();
            addBubble(data.answer || "تعذر الحصول على إجابة الآن. حاول مرة أخرى.", false);
            if (data.usage && usageStatus) {
              usageStatus.textContent = "الأسئلة مفتوحة (حتى " + maxQuestionWords + " كلمة للسؤال) • الصور المتبقية: " +
                data.usage.imagesRemaining + " من 3؛ تتجدد كل 20 ساعة.";
            }
          })
          .catch(function () {
            body.querySelector(".arabic-ai-bubble:last-child")?.remove();
            addBubble("تعذر الاتصال بالمساعد الذكي الآن. تحقق من الإنترنت وحاول مرة أخرى.", false);
          });
      });
    })();

    (function setupMovingWordClose() {
      const closeBtn = document.getElementById("thuluthCloseBtn");
      const wordWrap = document.getElementById("thuluthWordWrap");
      closeBtn?.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (wordWrap) wordWrap.style.display = "none";
      });
    })();

    (function setupMovingWordSound() {
      const wordBtn = document.getElementById("thuluthScreamer");
      const bookingModal = document.getElementById("jakhBookingModal");
      const bookingClose = document.getElementById("jakhBookingClose");
      const prayerModal = document.getElementById("jakhPrayerModal");
      const prayerClose = document.getElementById("jakhPrayerClose");
      const prayerHide = document.getElementById("jakhPrayerHide");
      const examReminderModal = document.getElementById("examReminderModal");
      const examReminderClose = document.getElementById("examReminderClose");
      const examReminderLater = document.getElementById("examReminderLater");
      const whatsAppLink = document.getElementById("jakhWhatsAppBooking");
      const waPhone = ${safeJsonForScript(normalizeWaPhone(settings.admin_whatsapp || settings.vodafone_number || "01066329782"))};
      const bookingMessage = encodeURIComponent("السلام عليكم، حابب أحجز مكان في منصة محمد يوسف وأعرف خطوات الاشتراك.");
      if (whatsAppLink) whatsAppLink.href = "https://wa.me/" + waPhone + "?text=" + bookingMessage;

      function openBookingModal() {
        bookingModal?.classList.add("open");
        bookingClose?.focus();
      }
      function closeBookingModal() {
        bookingModal?.classList.remove("open");
        wordBtn?.focus();
      }
      function openPrayerModal() {
        prayerModal?.classList.add("open");
        prayerClose?.focus();
      }
      function closePrayerModal(permanently = false) {
        prayerModal?.classList.remove("open");
        if (permanently) localStorage.setItem("jakh_prayer_hidden", "1");
        wordBtn?.focus();
      }
      function openExamReminder() {
        examReminderModal?.classList.add("open");
        examReminderClose?.focus();
      }
      function closeExamReminder() {
        examReminderModal?.classList.remove("open");
        wordBtn?.focus();
      }
      if (!wordBtn) return;

      wordBtn.addEventListener("click", function () {
        try {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextClass) return;
          const ctx = new AudioContextClass();
          const now = ctx.currentTime;
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, now);
          master.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
          master.connect(ctx.destination);

          [520, 690, 430].forEach(function (frequency, index) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const start = now + index * 0.13;
            osc.type = index === 1 ? "square" : "triangle";
            osc.frequency.setValueAtTime(frequency, start);
            osc.frequency.exponentialRampToValueAtTime(frequency * 1.18, start + 0.12);
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.16, start + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
            osc.connect(gain);
            gain.connect(master);
            osc.start(start);
            osc.stop(start + 0.18);
          });

          wordBtn.animate([
            { transform: "scale(1) rotate(-8deg)" },
            { transform: "scale(1.28) rotate(8deg)" },
            { transform: "scale(1) rotate(-8deg)" }
          ], { duration: 600, easing: "ease-out" });

          setTimeout(function () { ctx.close().catch(function () {}); }, 800);
        } catch {}
        if (location.pathname.startsWith("/student")) {
          if (examReminderModal) openExamReminder();
          else openPrayerModal();
        } else {
          openBookingModal();
        }
      });
      bookingClose?.addEventListener("click", closeBookingModal);
      prayerClose?.addEventListener("click", function () { closePrayerModal(false); });
      prayerHide?.addEventListener("click", function () { closePrayerModal(true); });
      prayerModal?.addEventListener("click", function (event) {
        if (event.target === prayerModal) closePrayerModal(false);
      });
      examReminderClose?.addEventListener("click", closeExamReminder);
      examReminderLater?.addEventListener("click", closeExamReminder);
      examReminderModal?.addEventListener("click", function (event) {
        if (event.target === examReminderModal) closeExamReminder();
      });
      bookingModal?.addEventListener("click", function (event) {
        if (event.target === bookingModal) closeBookingModal();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && bookingModal?.classList.contains("open")) closeBookingModal();
        if (event.key === "Escape" && prayerModal?.classList.contains("open")) closePrayerModal(false);
        if (event.key === "Escape" && examReminderModal?.classList.contains("open")) closeExamReminder();
      });

      const params = new URLSearchParams(location.search);
      if (examReminderModal) {
        setTimeout(openExamReminder, 900);
      } else if (
        params.get("welcome") === "1" &&
        localStorage.getItem("jakh_prayer_hidden") !== "1"
      ) {
        setTimeout(openPrayerModal, 350);
      }
    })();

    (function () {
      const admBtn = document.getElementById("footerAdminToggleBtn");
      const admMenu = document.getElementById("footerAdminMenu");
      admBtn?.addEventListener("click", function (e) {
        e.stopPropagation();
        if (window.location.pathname !== "/") return;
        const isOpen = admMenu?.classList.toggle("open") || false;
        admBtn.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", function (e) {
        if (admMenu && !admMenu.contains(e.target) && !admBtn?.contains(e.target)) {
          admMenu.classList.remove("open");
          admBtn?.setAttribute("aria-expanded", "false");
        }
      });
    })();

    (function () {
      const toggleEl = document.getElementById("themeToggle");
      const labelEl = document.getElementById("themeLabelText");
      let savedTheme = "";
      try { savedTheme = localStorage.getItem("nb_py_theme") || ""; } catch {}
      const cairoHour = Number(new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        hour12: false
      }).format(new Date()).slice(0, 2));
      const isDark = savedTheme ? savedTheme === "dark" : (cairoHour >= 19 || cairoHour < 6);
      if (isDark) {
        document.body.classList.add("dark");
        if (toggleEl) toggleEl.checked = true;
        if (labelEl) labelEl.textContent = "ليلي";
      } else {
        if (toggleEl) toggleEl.checked = false;
        if (labelEl) labelEl.textContent = "نهار";
      }
      toggleEl?.addEventListener("change", function () {
        const dark = document.body.classList.toggle("dark", toggleEl.checked);
        if (labelEl) labelEl.textContent = dark ? "ليلي" : "نهار";
        try { localStorage.setItem("nb_py_theme", dark ? "dark" : "light"); } catch {}
      });
    })();

    (function protectPlatformVideos() {
      document.querySelectorAll(".secure-player-box").forEach(function (player) {
        const sizeBtn = player.querySelector(".player-size-btn");
        sizeBtn?.addEventListener("click", async function () {
          try {
            if (!document.fullscreenElement) {
              await player.requestFullscreen();
              sizeBtn.textContent = "×";
            } else {
              await document.exitFullscreen();
              sizeBtn.textContent = "⛶";
            }
          } catch {}
        });
        document.addEventListener("fullscreenchange", function () {
          if (sizeBtn) sizeBtn.textContent = document.fullscreenElement ? "×" : "⛶";
        });
        player.addEventListener("contextmenu", function (event) { event.preventDefault(); });
        player.querySelectorAll("video, iframe").forEach(function (media) {
          media.addEventListener("dragstart", function (event) { event.preventDefault(); });
        });
      });

      document.addEventListener("contextmenu", function (event) {
        if (event.target.closest(".secure-player-box, video, iframe")) event.preventDefault();
      });
      document.addEventListener("dragstart", function (event) {
        if (event.target.closest(".secure-player-box, video, iframe")) event.preventDefault();
      });
      document.addEventListener("keydown", function (event) {
        const key = event.key.toLowerCase();
        if (
          event.key === "PrintScreen" ||
          (event.ctrlKey && ["s", "p", "u"].includes(key)) ||
          (event.metaKey && ["s", "p", "u"].includes(key)) ||
          (event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(key))
        ) {
          event.preventDefault();
          document.body.classList.add("screen-blackout");
          setTimeout(function () { document.body.classList.remove("screen-blackout"); }, 900);
        }
      });
      window.addEventListener("blur", function () {
        document.body.classList.add("screen-blackout");
        setTimeout(function () { document.body.classList.remove("screen-blackout"); }, 900);
      });
      document.addEventListener("visibilitychange", function () {
        document.body.classList.toggle("screen-blackout", document.hidden);
      });
    })();

    (function initPasswordEyes() {
      document.querySelectorAll("input[type='password']").forEach(function (inp) {
        if (inp.closest(".pwd-input-wrap")) return;
        const wrap = document.createElement("div");
        wrap.className = "pwd-input-wrap";
        inp.parentNode.insertBefore(wrap, inp);
        wrap.appendChild(inp);

        const eyeBtn = document.createElement("button");
        eyeBtn.type = "button";
        eyeBtn.className = "pwd-eye-btn";
        eyeBtn.title = "إظهار / إخفاء كلمة السر";
        eyeBtn.setAttribute("aria-label", "إظهار / إخفاء كلمة السر");
        eyeBtn.textContent = "🙉";

        eyeBtn.addEventListener("click", function () {
          const isHidden = inp.type === "password";
          inp.type = isHidden ? "text" : "password";
          eyeBtn.textContent = isHidden ? "🙈" : "🙉";
        });

        wrap.appendChild(eyeBtn);
      });
    })();

    (function setupDuaOnOpenOrRefresh() {
      const banner = document.getElementById("inlineDuaBanner");
      if (!banner) return;
      const navEntries = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
      const navType = navEntries && navEntries.length > 0 ? navEntries[0].type : "navigate";
      const alreadyShownInSession = sessionStorage.getItem("nb_dua_shown") === "1";
      const isRefresh = navType === "reload";
      function hideBanner() { banner.classList.add("dua-done"); }
      if (!alreadyShownInSession || isRefresh) {
        sessionStorage.setItem("nb_dua_shown", "1");
        banner.classList.remove("dua-done");
        const timer = setTimeout(hideBanner, 4000);
        document.getElementById("hideDuaBtn")?.addEventListener("click", function () {
          clearTimeout(timer);
          hideBanner();
        });
      }
    })();

    (function initSingleSessionGuard() {
      const isLoggedStudent = ${student ? "true" : "false"};
      const isLoggedStaff = ${isStaff ? "true" : "false"};
      if (!isLoggedStudent && !isLoggedStaff) return;

      let sessionCheckInFlight = false;
      async function checkSingleStudentSession() {
        if (document.visibilityState !== "visible" || sessionCheckInFlight) return;
        sessionCheckInFlight = true;
        try {
          const res = await fetch("/api/session/check");
          if (!res.ok) return;
          const data = await res.json();
          if (data.kicked) {
            window.startPageNavigationLoader?.();
            window.location.href = data.redirect || "/student?tab=login";
          }
        } catch {} finally {
          sessionCheckInFlight = false;
        }
      }
      checkSingleStudentSession();
      setInterval(checkSingleStudentSession, 30000);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") checkSingleStudentSession();
      });
    })();

    (function initSupportAndBellNotifications() {
      const fabBtn = document.getElementById("supportFabBtn");
      const winEl = document.getElementById("supportChatWindow");
      const closeBtn = document.getElementById("supportCloseBtn");
      const bodyEl = document.getElementById("supportChatBody");
      const nameBox = document.getElementById("supportNameBox");
      const nameInput = document.getElementById("supportVisitorNameInput");
      const saveNameBtn = document.getElementById("supportSaveNameBtn");
      const formEl = document.getElementById("supportChatForm");
      const plusBtn = document.getElementById("supportPlusBtn");
      const fileInput = document.getElementById("supportSingleImageFile");
      const imgChip = document.getElementById("supportImgChip");
      const imgNameLbl = document.getElementById("supportImgName");
      const clearImgBtn = document.getElementById("supportClearImgBtn");
      const msgInput = document.getElementById("supportMsgInput");
      const chatBadge = document.getElementById("supportChatBadge");

      const bellBtn = document.getElementById("yellowNotifBellBtn");
      const bellBadge = document.getElementById("yellowBellBadge");
      const bellPopover = document.getElementById("yellowNotifPopover");
      const bellList = document.getElementById("yellowNotifList");
      const isStaffPage = ${isStaff ? "true" : "false"};

      let sessionId = localStorage.getItem("jakh_sup_sid") || "";
      const requestedSupportSession = new URLSearchParams(location.search).get("support_session_id");
      if (requestedSupportSession) {
        sessionId = requestedSupportSession;
        localStorage.setItem("jakh_sup_sid", sessionId);
      }
      if (!sessionId) {
        sessionId = "sup_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        localStorage.setItem("jakh_sup_sid", sessionId);
      }

      function isSupportOfficeOpen() {
        const nowParts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Cairo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).formatToParts(new Date());
        const hour = Number(nowParts.find(p => p.type === "hour")?.value || 0);
        const minute = Number(nowParts.find(p => p.type === "minute")?.value || 0);
        const totalMinutes = hour * 60 + minute;
        return totalMinutes >= 10 * 60 && totalMinutes < 19 * 60;
      }

      function showOutsideHoursFlyer() {
        document.querySelectorAll(".outside-hours-flyer").forEach(function (oldFlyer) {
          oldFlyer.remove();
        });
        const flyer = document.createElement("div");
        flyer.className = "outside-hours-flyer";
        flyer.textContent = "احنا خارج اوقات العمل ياجخ";
        document.body.appendChild(flyer);
        setTimeout(function () { flyer.remove(); }, 7100);
      }

      let visitorName = localStorage.getItem("jakh_sup_name") || ${safeJsonForScript(defaultChatName)} || "";
      let attachedSingleImage = "";
      let messages = [];
      let readAdminIds = [];
      try {
        readAdminIds = JSON.parse(localStorage.getItem("jakh_sup_read_ids") || "[]");
        if (!Array.isArray(readAdminIds)) readAdminIds = [];
      } catch {
        readAdminIds = [];
      }

      let dismissedAcademicKeys = [];
      try {
        dismissedAcademicKeys = JSON.parse(localStorage.getItem("jakh_acad_dismissed") || "[]");
        if (!Array.isArray(dismissedAcademicKeys)) dismissedAcademicKeys = [];
      } catch {
        dismissedAcademicKeys = [];
      }

      const serverAcademicItems = ${safeJsonForScript(academicUnreadItems)};

      function escLocal(s) {
        return String(s ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function getAdminMsgKey(m, idx) {
        return String(m.id || m.at || ("adm_" + idx + "_" + (m.text || "").slice(0, 20)));
      }

      function getUnreadAdminMessages() {
        const list = [];
        messages.forEach(function (m, idx) {
          if (m.sender === "admin") {
            const k = getAdminMsgKey(m, idx);
            if (!readAdminIds.includes(k)) {
              list.push({ msg: m, key: k });
            }
          }
        });
        return list;
      }

      function persistReadStateToServer(ids) {
        fetch("/api/support/mark-read", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_id: sessionId, read_admin_ids: ids })
        }).catch(function () {});
      }

      function markAllCurrentAdminMessagesAsRead() {
        let changed = false;
        messages.forEach(function (m, idx) {
          if (m.sender === "admin") {
            const k = getAdminMsgKey(m, idx);
            if (!readAdminIds.includes(k)) {
              readAdminIds.push(k);
              changed = true;
            }
          }
        });
        localStorage.setItem("jakh_sup_read_ids", JSON.stringify(readAdminIds));
        if (changed) persistReadStateToServer(readAdminIds);
      }

      function refreshAllBells() {
        if (winEl && winEl.classList.contains("open")) {
          markAllCurrentAdminMessagesAsRead();
        }
        const unreadAdmin = getUnreadAdminMessages();
        const supUnread = unreadAdmin.length;
        const acadUnreadList = serverAcademicItems.filter(it => !dismissedAcademicKeys.includes(it.key));
        const totalUnread = supUnread + acadUnreadList.length;

        if (chatBadge) {
          chatBadge.textContent = String(supUnread);
          chatBadge.classList.toggle("hidden-badge", supUnread <= 0);
        }

        if (bellBadge) {
          bellBadge.textContent = String(totalUnread);
          bellBadge.classList.toggle("hidden-badge", totalUnread <= 0);
        }

        if (bellBtn) {
          bellBtn.classList.toggle("has-alert", totalUnread > 0);
        }

        if (bellList) {
          const cards = [];
          if (supUnread > 0) {
            const latestAdminMsg = unreadAdmin[unreadAdmin.length - 1].msg;
            cards.push(
              '<div class="notif-item-card">' +
                '<span class="pill pill-ok">الدعم الفني</span>' +
                '<div style="font-weight:800; margin-top:4px;">رسالة جديدة من الدعم الفني (' + supUnread + ')</div>' +
                (latestAdminMsg?.text ? '<div class="muted" style="margin-top:2px;">' + escLocal(latestAdminMsg.text.slice(0, 75)) + '</div>' : '') +
                '<button type="button" class="btn btn-blue btn-sm" style="margin-top:6px;" id="openChatFromBellBtn">فتح الرسالة وإخفاء الإشعار</button>' +
              '</div>'
            );
          }
          acadUnreadList.forEach(it => {
            cards.push(
              '<div class="notif-item-card">' +
                '<span class="pill pill-warn">' + escLocal(it.kind) + '</span>' +
                '<div style="font-weight:800; margin-top:4px;">' + escLocal(it.title) + '</div>' +
                '<div class="muted" style="margin-top:2px;">' + escLocal(it.preview) + '</div>' +
                '<a href="' + escLocal(it.href) + '" data-acad-key="' + escLocal(it.key) + '" class="acad-open-link" style="display:inline-block; margin-top:6px; font-weight:800; font-size:0.8rem; color:var(--accent);">عرض الرد</a>' +
              '</div>'
            );
          });
          bellList.innerHTML = cards.length
            ? cards.join("")
            : '<div class="muted" style="font-size:0.84rem; margin-top:10px;">لا توجد إشعارات جديدة حالياً.</div>';

          document.getElementById("openChatFromBellBtn")?.addEventListener("click", function () {
            bellPopover?.classList.remove("open");
            winEl?.classList.add("open");
            markAllCurrentAdminMessagesAsRead();
            renderChatMessages();
          });

          bellList.querySelectorAll(".acad-open-link").forEach(function (lnk) {
            lnk.addEventListener("click", function () {
              const k = lnk.getAttribute("data-acad-key");
              if (k && !dismissedAcademicKeys.includes(k)) {
                dismissedAcademicKeys.push(k);
                localStorage.setItem("jakh_acad_dismissed", JSON.stringify(dismissedAcademicKeys));
              }
              refreshAllBells();
            });
          });
        }
      }

      bellBtn?.addEventListener("click", function (e) {
        e.stopPropagation();
        bellPopover?.classList.toggle("open");
        if ("Notification" in window && Notification.permission === "default") {
          Notification.requestPermission().catch(function () {});
        }
      });

      let lastForumAlertKey = localStorage.getItem("jakh_forum_alert_key") || "";
      let forumPollInFlight = false;
      async function pollForumReplies() {
        if (document.visibilityState !== "visible" || forumPollInFlight) return;
        forumPollInFlight = true;
        try {
          const response = await fetch("/api/student/alerts");
          if (!response.ok) return;
          const data = await response.json();
          const items = Array.isArray(data.items) ? data.items : [];
          const latest = items[0];
          if (latest) {
            if (lastForumAlertKey && latest.key !== lastForumAlertKey && "Notification" in window && Notification.permission === "granted") {
              new Notification(latest.kind === "محاضرة جديدة" ? "محاضرة جديدة نزلت" : "تم الرد على مشاركتك", {
                body: latest.title || (latest.kind === "محاضرة جديدة" ? "تفقد المحاضرة الجديدة." : "تفقد رد فريق الدعم في المنتدى.")
              });
            }
            lastForumAlertKey = latest.key;
            localStorage.setItem("jakh_forum_alert_key", lastForumAlertKey);
          }
          serverAcademicItems.splice(0, serverAcademicItems.length, ...items);
          refreshAllBells();
        } catch {} finally {
          forumPollInFlight = false;
        }
      }
      if (isStaffPage) {
        let staffBellPollInFlight = false;
        async function pollStaffBell() {
          if (document.visibilityState !== "visible" || staffBellPollInFlight) return;
          staffBellPollInFlight = true;
          try {
            const response = await fetch("/api/staff/alerts");
            if (!response.ok) return;
            const data = await response.json();
            const staffItems = serverAcademicItems.filter(item => !String(item.key || "").startsWith("staff_"));
            if (data.pending && data.latest_key) {
              const isForum = String(data.title || "").includes("المنتدى");
              staffItems.unshift({
                key: "staff_" + data.latest_key,
                kind: isForum ? "المنتدى" : "الدعم الفني",
                title: String(data.title || "رسالة جديدة"),
                preview: String(data.body || ""),
                href: (location.pathname.startsWith("/team") ? "/team" : "/admin") +
                  "?section=" + (isForum ? "forum" : "support")
              });
            }
            serverAcademicItems.splice(0, serverAcademicItems.length, ...staffItems);
            refreshAllBells();
          } catch {} finally {
            staffBellPollInFlight = false;
          }
        }
        pollStaffBell();
        setInterval(pollStaffBell, 30000);
        document.addEventListener("visibilitychange", function () {
          if (document.visibilityState === "visible") pollStaffBell();
        });
      } else {
        pollForumReplies();
        setInterval(pollForumReplies, 30000);
        document.addEventListener("visibilitychange", function () {
          if (document.visibilityState === "visible") pollForumReplies();
        });
      }

      if (new URLSearchParams(location.search).get("open_support") === "1" && winEl) {
        winEl.classList.add("open");
        syncThread();
      }

      document.addEventListener("click", function (e) {
        if (bellPopover && !bellPopover.contains(e.target) && !bellBtn?.contains(e.target)) {
          bellPopover.classList.remove("open");
        }
      });

      function renderChatMessages() {
        if (!bodyEl) return;
        const parts = [];
        const officeOpen = isSupportOfficeOpen();
        const statusElement = document.getElementById("supportOfficeStatus");
        if (statusElement) {
          statusElement.textContent = officeOpen
            ? "نحن متاحون الآن • من 10 صباحاً إلى 7 مساءً"
            : "خارج أوقات العمل • الساعة الآن خارج فترة الدعم من 10 صباحاً إلى 7 مساءً";
          statusElement.classList.toggle("closed", !officeOpen);
        }
        parts.push('<div class="chat-bubble-bot">أهلاً بك مع الدعم الفني لمستر محمد يوسف</div>');
        if (!visitorName) {
          parts.push('<div class="chat-bubble-bot">من فضلك ضع اسمك في الخانة بالأسفل لنبدأ.</div>');
        } else {
          parts.push('<div class="chat-bubble-bot">أهلاً بك يا ' + escLocal(visitorName) + '، ضع سؤالك</div>');
        }

        messages.forEach(function (m) {
          if (m.sender === "admin") {
            const senderLbl = m.sender_name ? ("تيم الدعم • " + m.sender_name) : "تيم الدعم • مستر محمد يوسف";
            parts.push(
              '<div class="chat-bubble-admin">' +
                '<div style="font-size:0.74rem; opacity:0.82; margin-bottom:2px;">' + escLocal(senderLbl) + '</div>' +
                (m.text ? '<div>' + escLocal(m.text) + '</div>' : '') +
                (m.image_url ? '<img class="chat-msg-img" src="' + escLocal(m.image_url) + '" alt="مرفق الدعم" />' : '') +
                (m.audio_url ? '<audio class="student-listen-only" controls controlsList="nodownload noplaybackrate" disablePictureInPicture preload="none" src="' + escLocal(m.audio_url) + '" oncontextmenu="return false" style="display:block;width:min(100%,520px);margin-top:8px;"></audio>' : '') +
              '</div>'
            );
          } else {
            parts.push(
              '<div class="chat-bubble-user">' +
                (m.text ? '<div>' + escLocal(m.text) + '</div>' : '') +
                (m.image_url ? '<img class="chat-msg-img" src="' + escLocal(m.image_url) + '" alt="صورة مرفقة" />' : '') +
                (m.audio_url ? '<audio class="student-listen-only" controls controlsList="nodownload noplaybackrate" disablePictureInPicture preload="none" src="' + escLocal(m.audio_url) + '" oncontextmenu="return false" style="display:block;width:min(100%,520px);margin-top:8px;"></audio>' : '') +
              '</div>'
            );
          }
        });

        bodyEl.innerHTML = parts.join("");
        bodyEl.scrollTop = bodyEl.scrollHeight;

        if (nameBox && formEl) {
          if (visitorName) {
            nameBox.style.display = "none";
            formEl.style.display = "block";
          } else {
            nameBox.style.display = "flex";
            formEl.style.display = "none";
          }
        }
        refreshAllBells();
      }

      let supportSyncInFlight = false;
      async function syncThread() {
        if (document.visibilityState !== "visible" || !winEl?.classList.contains("open") || supportSyncInFlight) return;
        supportSyncInFlight = true;
        try {
          const res = await fetch("/api/support/thread?session_id=" + encodeURIComponent(sessionId));
          if (!res.ok) return;
          const data = await res.json();
          if (data.visitor_name && !visitorName) {
            visitorName = data.visitor_name;
            localStorage.setItem("jakh_sup_name", visitorName);
          }
          if (Array.isArray(data.read_admin_ids)) {
            data.read_admin_ids.forEach(function (id) {
              if (!readAdminIds.includes(id)) readAdminIds.push(id);
            });
            localStorage.setItem("jakh_sup_read_ids", JSON.stringify(readAdminIds));
          }
          messages = Array.isArray(data.messages) ? data.messages : [];
          const unreadAdmin = getUnreadAdminMessages();
          if (unreadAdmin.length > 0 && "Notification" in window && Notification.permission === "granted") {
            const latest = unreadAdmin[unreadAdmin.length - 1].msg;
            const latestKey = unreadAdmin[unreadAdmin.length - 1].key;
            if (localStorage.getItem("jakh_sup_notified_id") !== latestKey) {
              localStorage.setItem("jakh_sup_notified_id", latestKey);
              new Notification("تم الرد عليك، تفقد رسالة الدعم", {
                body: latest.text ? latest.text.slice(0, 100) : "رد فريق الدعم الفني على رسالتك"
              });
            }
          }
          if (winEl && winEl.classList.contains("open")) {
            markAllCurrentAdminMessagesAsRead();
          }
          renderChatMessages();
        } catch {} finally {
          supportSyncInFlight = false;
        }
      }

      fabBtn?.addEventListener("click", function () {
        if (!winEl) return;
        const willOpen = !winEl.classList.contains("open");
        document.getElementById("arabicAiWindow")?.classList.remove("open");
        winEl.classList.toggle("open", willOpen);
        if (willOpen) {
          if ("Notification" in window && Notification.permission === "default") {
            Notification.requestPermission().catch(function () {});
          }
          markAllCurrentAdminMessagesAsRead();
        }
        renderChatMessages();
        if (willOpen) syncThread();
      });

      closeBtn?.addEventListener("click", function () {
        winEl?.classList.remove("open");
        refreshAllBells();
      });

      async function confirmVisitorName() {
        const val = (nameInput?.value || "").trim();
        if (!val) {
          nameInput?.focus();
          return;
        }
        visitorName = val;
        localStorage.setItem("jakh_sup_name", visitorName);
        renderChatMessages();
        msgInput?.focus();
        try {
          await fetch("/api/support/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              session_id: sessionId,
              visitor_name: visitorName,
              student_phone: ${safeJsonForScript(defaultChatPhone)},
              register_name_only: true
            })
          });
        } catch {}
      }

      saveNameBtn?.addEventListener("click", confirmVisitorName);
      nameInput?.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          confirmVisitorName();
        }
      });

      plusBtn?.addEventListener("click", function () { fileInput?.click(); });

      fileInput?.addEventListener("change", function () {
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          attachedSingleImage = "";
          imgChip?.classList.remove("has-img");
          return;
        }
        if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type.toLowerCase()) || file.size > ${MAX_IMAGE_BYTES}) {
          alert("اختر صورة بصيغة JPG أو PNG أو WEBP أو GIF لا يتجاوز حجمها 4 ميجابايت.");
          fileInput.value = "";
          attachedSingleImage = "";
          imgChip?.classList.remove("has-img");
          return;
        }
        const reader = new FileReader();
        reader.onload = function () {
          attachedSingleImage = String(reader.result || "");
          if (imgNameLbl) imgNameLbl.textContent = "صورة واحدة: " + file.name;
          imgChip?.classList.add("has-img");
        };
        reader.readAsDataURL(file);
        fileInput.value = "";
      });

      clearImgBtn?.addEventListener("click", function () {
        attachedSingleImage = "";
        imgChip?.classList.remove("has-img");
      });

      formEl?.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (!isSupportOfficeOpen()) {
          const statusElement = document.getElementById("supportOfficeStatus");
          if (statusElement) {
            statusElement.textContent = "خارج أوقات العمل • احنا خارج اوقات العمل، ارجع من 10 صباحاً إلى 7 مساءً";
            statusElement.classList.add("closed");
          }
          showOutsideHoursFlyer();
          return;
        }
        const textVal = (msgInput?.value || "").trim();
        if (!textVal && !attachedSingleImage) return;
        if (!visitorName) {
          confirmVisitorName();
          return;
        }

        const msgId = "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        const payload = {
          session_id: sessionId,
          visitor_name: visitorName,
          student_phone: ${safeJsonForScript(defaultChatPhone)},
          text: textVal,
          image_url: attachedSingleImage,
          msg_id: msgId
        };

        messages.push({
          id: msgId,
          sender: "user",
          sender_name: visitorName,
          text: textVal,
          image_url: attachedSingleImage,
          at: new Date().toISOString()
        });
        if (msgInput) msgInput.value = "";
        attachedSingleImage = "";
        imgChip?.classList.remove("has-img");
        renderChatMessages();

        try {
          const res = await fetch("/api/support/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (res.status === 423) {
            const statusElement = document.getElementById("supportOfficeStatus");
            if (statusElement) {
              statusElement.textContent = "خارج أوقات العمل • احنا خارج اوقات العمل، ارجع من 10 صباحاً إلى 7 مساءً";
              statusElement.classList.add("closed");
            }
            showOutsideHoursFlyer();
            messages = messages.filter(function (m) { return m.id !== msgId; });
            renderChatMessages();
          } else if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data.messages)) {
              messages = data.messages;
              renderChatMessages();
            }
          } else {
            const data = await res.json().catch(function () { return {}; });
            messages = messages.filter(function (m) { return m.id !== msgId; });
            renderChatMessages();
            alert(data.message || "تعذر إرسال الرسالة. حاول مرة أخرى.");
          }
        } catch {}
      });

      renderChatMessages();
      syncThread();
      setInterval(syncThread, 15000);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") syncThread();
      });
    })();
  </script>
</body>
</html>`;
}

function renderLanding(settings) {
  return `
<div class="landing-hero-box">
  <div class="landing-hero-card">
    <div class="hero-teacher-frame">
      <img src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" onerror="this.style.display='none';" />
      <div class="hero-neon-text">جاهز تبدأ رحلتك؟</div>
    </div>
    <div class="hero-copy">
      <span class="hero-eyebrow"><span>★</span> معلم أول لغة عربية</span>
      <h1 class="hero-title">أهلاً بك في رحلتك مع <span>محمد يوسف</span></h1>
      <div class="hero-subtitle">مسيرة عطاء تمتد لأكثر من 30 عاماً</div>
      <p class="hero-description">
        تعلّم اللغة العربية بخطوات واضحة ومنهجية متكاملة صُممت خصيصاً لطلاب المرحلة الثانوية الأزهرية. داخل منصة محمد يوسف ستجد شرحاً مرتباً لكل فروع اللغة العربية السبعة، ومراجعات مركزة، وواجبات تتابع تقدمك بها، ونظاماً يراقب مستواك ويقودك تدريجياً نحو الإتقان والاستعداد للامتحانات بثقة.
        <br />كل درس مصمم ليجمع بين شرح القاعدة وفهم معناها وتطبيقها عملياً في الأسئلة والنصوص والتعبير. أنت لن تشاهد درساً فقط، بل ستفهم الدرس، وتختبر نفسك، وتعرف نقطة ضعفك، ثم تبدأ مرحلة التقوية والمتابعة حتى تصل إلى أعلى درجة ممكنة.
        <br />مع خبرة تمتد لأكثر من 30 عاماً في تدريس وتأسيس طلاب الصف الأول والثاني والثالث الثانوي الأزهرى، علمي وأدبي، نقدم طريقاً منظماً يجمع العلم والخبرة والمتابعة الشخصية في مكان واحد.
      </p>
      <div class="hero-actions">
        <a class="btn btn-blue" href="/student?tab=register&step=1" id="startJourneyBtn">ابدأ معنا الآن <span>←</span></a>
        <a class="btn btn-out" href="/student?tab=login">دخول إلى حسابي</a>
      </div>
      <div class="hero-trust-row">
        <div class="hero-trust-item"><span class="hero-trust-icon">✓</span>شرح منظم ومتبسط</div>
        <div class="hero-trust-item"><span class="hero-trust-icon">✓</span>امتحانات وتقييم مستمر</div>
        <div class="hero-trust-item"><span class="hero-trust-icon">✓</span>متابعة دقيقة للطلاب</div>
      </div>
    </div>
  </div>
</div>

<div class="landing-stats">
  <div class="landing-stat"><strong>30+</strong><span>عاما من الخبرة</span></div>
  <div class="landing-stat"><strong>7</strong><span>فروع للغة العربية</span></div>
  <div class="landing-stat"><strong>3</strong><span>صفوف ثانوية أزهرية</span></div>
  <div class="landing-stat"><strong>1</strong><span>منهج واضح ومتكامل</span></div>
</div>

<div class="landing-start-section">
  <div class="card" style="margin-bottom:0; padding:24px;">
    <div style="text-align:center;">
      <h2 style="font-size:1.45rem; font-weight:900;">كل ما تحتاجه في مكان واحد</h2>
      <p class="muted" style="margin-top:5px; font-size:0.88rem;">تابع دروسك وواجباتك ونتائجك من حساب واحد</p>
    </div>
    <div class="landing-feature-grid">
      <a class="landing-feature" href="/student?tab=login">
        <span class="landing-feature-icon">📚</span>
        <span><strong>دروس ومراجعات</strong><p>شروحات مرتبة تغطي الفروع السبعة للمناهج الأزهرية.</p></span>
      </a>
      <a class="landing-feature" href="/student?tab=login">
        <span class="landing-feature-icon">📝</span>
        <span><strong>واجبات وامتحانات</strong><p>تدريبات تقيس مستواك وتساعدك على الاستعداد بقوة.</p></span>
      </a>
      <a class="landing-feature" href="/student?tab=login">
        <span class="landing-feature-icon">📊</span>
        <span><strong>متابعة تقدمك</strong><p>راجع نتيجتك وأداءك خطوة بخطوة مع فريق المنصة.</p></span>
      </a>
    </div>
  </div>
</div>

<div class="landing-start-section">
  <div class="card" style="margin-bottom:0;padding:28px;">
    <div style="text-align:center;max-width:860px;margin:0 auto;">
      <span class="pill pill-ok">منهج الأستاذ محمد يوسف</span>
      <h2 style="font-size:1.55rem;font-weight:900;margin-top:10px;color:var(--accent);">من الفهم إلى الإتقان، ومن المراجعة إلى الدرجة النهائية</h2>
      <p class="muted" style="margin-top:10px;font-size:0.94rem;line-height:2;">
        المنهج ليس مجموعة دروس منفصلة؛ إنه رحلة تعليمية تبدأ بتوضيح القاعدة بلغة بسيطة، ثم تثبيتها بالأمثلة والتمارين، ثم تدريب الطالب على أسئلة الامتحان، ومتابعة نتايج الواجبات لمعرفة أين يحتاج إلى مزيد من الشرح والتدريب.
        لهذا صممنا المنصة لتأخذ بيد الطالب خطوة بخطوة، سواء كان في مرحلة التأسيس أو المراجعة النهائية أو السعي لتحقيق التفوق والدرجة الكاملة.
      </p>
    </div>
    <div class="landing-feature-grid" style="margin-top:22px;">
      <div class="landing-feature">
        <span class="landing-feature-icon">🎯</span>
        <span><strong>شرح يركز على المطلوب</strong><p>نربط كل قاعدة بطرق السؤال والخطأ الشائع وطرق الحل السريع في الامتحان.</p></span>
      </div>
      <div class="landing-feature">
        <span class="landing-feature-icon">🧠</span>
        <span><strong>تطبيق وفهم حقيقي</strong><p>كل درس يتدرج من التوضيح إلى الأمثلة ثم التدريبات حتى تثبت المعلومة.</p></span>
      </div>
      <div class="landing-feature">
        <span class="landing-feature-icon">📈</span>
        <span><strong>متابعة مستمرة للتقدم</strong><p>نتائج الواجبات ونسب الإنجاز تساعد الطالب والإدارة على بناء خطة مراجعة أدق.</p></span>
      </div>
    </div>
  </div>
</div>

<div class="landing-journey">
  <div class="card" style="margin-bottom:0; padding:24px;">
    <div style="text-align:center; margin-bottom:16px;">
      <h2 style="font-size:1.42rem; font-weight:900;">رحلتك في المنصة من البداية للنهاية</h2>
      <p class="muted" style="margin-top:5px; font-size:0.88rem;">خطوات بسيطة تعينك على المذاكرة والتفوق باستمرار</p>
    </div>
    <div class="journey-grid">
      <div class="journey-step">
        <div class="journey-number">1</div>
        <h3>أنشئ حسابك</h3>
        <p>سجّل بياناتك الدراسية وابدأ رحلتك على المنصة بسهولة وأمان.</p>
      </div>
      <div class="journey-step">
        <div class="journey-number">2</div>
        <h3>تابع الدروس والواجبات</h3>
        <p>ادخل إلى الدروس والتمارين والمراجعات المصنّفة حسب الصف والشعبة.</p>
      </div>
      <div class="journey-step">
        <div class="journey-number">3</div>
        <h3>حل الامتحانات وراقب تقدمك</h3>
        <p>اختبر نفسك، اعرف نتيجتك، وتابع مستواك للتطوير قبل الامتحان الرسمي.</p>
      </div>
    </div>
  </div>
</div>

<div class="landing-cta">
  <div class="landing-cta-box">
    <h2>جاهز تبدأ أقوى؟</h2>
    <p>انضم الآن للمنصة، ونظّم مذاكرتك مع شرح واضح وواجبات ومتابعة مستمرة في اللغة العربية.</p>
    <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
      <a class="btn" style="background:#fff; color:#16484a; min-width:190px;" href="/student?tab=register&step=1">إنشاء حساب جديد</a>
      <a class="btn" style="background:rgba(255,255,255,0.12); color:#fff; border:1px solid rgba(255,255,255,0.55); min-width:170px;" href="/student?tab=login">تسجيل الدخول</a>
    </div>
  </div>
</div>`;
}

function renderLandingIntro(settings) {
  return `
  <style>
    body.landing-intro-active { overflow: hidden; }
    .landing-intro-content { opacity: 0; visibility: hidden; }
    .landing-intro-content.is-visible { opacity: 1; visibility: visible; transition: opacity .65s ease; }
    .landing-intro {
      position: fixed; inset: 0; z-index: 10000; display: grid; place-items: center;
      overflow: hidden; background: radial-gradient(ellipse at center, #285650 0%, #102d39 72%);
      color: #fff; perspective: 1300px; animation: intro-light 5.8s ease forwards;
    }
    .landing-intro-book { position: relative; width: min(76vw, 370px); height: min(64vh, 470px); min-height: 330px; perspective: 1200px; }
    .landing-intro-pages, .landing-intro-page {
      position: absolute; inset: 9px 5px 8px 17px; border-radius: 5px 15px 15px 5px;
      background: repeating-linear-gradient(0deg, #f8f2df 0 2px, #d9cfb8 3px 4px);
      box-shadow: 8px 10px 24px #071a20a6;
    }
    .landing-intro-leaf {
      position: absolute; z-index: 3; inset: 9px 5px 8px 17px; border-radius: 5px 15px 15px 5px;
      background: linear-gradient(90deg, #d6c9aa, #fff8e6 12%, #f8f2df 86%, #dacba9);
      box-shadow: 5px 4px 12px #071a204d; transform-origin: left center; backface-visibility: hidden;
      animation: intro-page-flip .48s cubic-bezier(.45,.05,.2,1) forwards;
    }
    .landing-intro-leaf:nth-of-type(2) { animation-delay: 1.32s; }
    .landing-intro-leaf:nth-of-type(3) { animation-delay: 1.58s; }
    .landing-intro-leaf:nth-of-type(4) { animation-delay: 1.84s; }
    .landing-intro-page { z-index: 2; display: grid; place-items: center; overflow: hidden; background: #f8f2df; }
    .landing-intro-page img { width: 100%; height: 100%; object-fit: cover; opacity: 0; animation: intro-photo 5.8s ease forwards; animation-delay: .35s; }
    .landing-intro-cover {
      position: absolute; z-index: 4; inset: 0 13px 0 0; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 12px; padding: 26px 18px;
      border: 5px double #d6b66f; border-radius: 5px 16px 16px 5px;
      background: radial-gradient(circle at 50% 32%, #28675d, #123b3e 72%);
      box-shadow: inset 8px 0 12px #ffffff12, 12px 17px 30px #071a20a8;
      transform-origin: left center; backface-visibility: hidden;
      animation: intro-cover-open 1.15s cubic-bezier(.5,.05,.2,1) forwards; animation-delay: 1.25s;
    }
    .landing-intro-cover::before { content: ""; position: absolute; inset: 12px; border: 1px solid #d6b66f9c; border-radius: 3px 10px 10px 3px; }
    .landing-intro-cover h1 { z-index: 1; margin: 0; color: #f4d98e; font-size: clamp(2.2rem, 9vw, 3.5rem); font-weight: 900; text-align: center; text-shadow: 0 4px 16px #071a20; }
    .landing-intro-cover p { z-index: 1; margin: 0; color: #fff8e4; font-family: "Aref Ruqaa", serif; font-size: clamp(1.2rem, 5vw, 1.8rem); font-weight: 700; }
    .landing-intro-ornament { z-index: 1; color: #e2c47a; font-size: 2rem; }
    .landing-intro-caption {
      position: absolute; right: 0; bottom: -62px; left: 0; margin: 0;
      color: #fff8e4; text-align: center; font-weight: 800; font-size: clamp(1rem, 4vw, 1.2rem);
      opacity: 0; animation: intro-greeting 5.8s ease forwards;
    }
    .landing-intro-flash { position: absolute; inset: 0; z-index: 2; background: #fff; opacity: 0; pointer-events: none; animation: intro-flash 5.8s ease forwards; }
    @keyframes intro-cover-open { 0% { transform: rotateY(0); } 100% { transform: rotateY(-158deg); } }
    @keyframes intro-page-flip { 0% { transform: rotateY(0); } 100% { transform: rotateY(-165deg); } }
    @keyframes intro-photo { 0%, 20% { opacity: 0; transform: scale(1.08); } 42%, 76% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
    @keyframes intro-greeting { 0%, 82% { opacity: 0; transform: translateY(10px); } 88%, 98% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; } }
    @keyframes intro-flash { 0%, 72% { opacity: 0; } 78% { opacity: 1; } 84%, 100% { opacity: 0; } }
    @keyframes intro-light { 0%, 96% { opacity: 1; visibility: visible; } 100% { opacity: 0; visibility: hidden; pointer-events: none; } }
    @media (prefers-reduced-motion: reduce) {
      .landing-intro, .landing-intro-cover, .landing-intro-page img, .landing-intro-caption, .landing-intro-flash {
        animation-duration: 1.5s; animation-delay: 0s;
      }
      .landing-intro-leaf { display: none; }
    }
    @media (max-width: 600px) {
      .landing-intro-book {
        width: min(78vw, 320px); height: min(55vh, 380px); min-height: 220px;
        transform: translateY(-18px);
      }
      .landing-intro-cover { gap: 9px; padding: 18px 12px; }
      .landing-intro-cover h1 { font-size: clamp(1.9rem, 8vw, 2.4rem); }
      .landing-intro-cover p { font-size: clamp(1.05rem, 4.6vw, 1.35rem); }
      .landing-intro-ornament { font-size: 1.6rem; }
      .landing-intro-caption { bottom: -44px; padding: 0 8px; font-size: .9rem; line-height: 1.55; }

      .page-layer > .topbar { min-height: 0; padding: 10px 12px; gap: 8px; justify-content: center; }
      .page-layer > .topbar > .brand-box { flex: 1 1 100%; justify-content: center; gap: 9px; }
      .page-layer > .topbar > .brand-box .brand-logo-badge { width: 48px; height: 48px; flex: 0 0 48px; border-radius: 14px; }
      .page-layer > .topbar > .brand-box > div { min-width: 0; }
      .page-layer > .topbar > .brand-box .brand-thuluth-name { font-size: .94rem; }
      .page-layer > .topbar > .brand-box .muted { font-size: .67rem !important; line-height: 1.5; }
      .page-layer > .topbar > div:last-child { width: 100%; justify-content: center; gap: 6px !important; }
      .page-layer > .topbar > div:last-child > .btn { min-height: 38px; padding: 7px 10px; font-size: .73rem; }

      .landing-hero-box { margin-top: 12px; padding: 0 10px; }
      .landing-hero-card { gap: 16px; padding: 15px; border-radius: 20px; }
      .hero-teacher-frame { width: 100%; max-width: 280px; height: min(78vw, 290px); min-height: 0; padding: 8px; border-radius: 20px; }
      .hero-teacher-frame img { max-height: 100%; }
      .hero-neon-text {
        bottom: 7px; min-width: 0; max-width: calc(100% - 16px); padding: 5px 9px;
        white-space: normal; text-align: center; font-size: .78rem; line-height: 1.45;
      }
      .hero-title { margin-top: 10px; font-size: clamp(1.65rem, 7vw, 2.1rem); line-height: 1.42; }
      .hero-subtitle { font-size: 1rem; line-height: 1.6; }
      .hero-description { margin-top: 10px; font-size: .86rem; line-height: 1.8; }
      .hero-actions { display: grid; grid-template-columns: 1fr; gap: 9px; margin-top: 16px; }
      .hero-actions .btn { width: 100%; min-width: 0; min-height: 46px; padding: 10px 12px; }
      .hero-trust-row { display: grid; grid-template-columns: 1fr; gap: 8px; margin-top: 14px; }
      .hero-trust-item { font-size: .76rem; }

      .landing-stats { gap: 8px; margin-top: 12px; padding: 0 10px; }
      .landing-stat { padding: 14px 8px; border-radius: 15px; }
      .landing-stat strong { font-size: 1.35rem; }
      .landing-stat span { font-size: .72rem; line-height: 1.5; }
      .landing-start-section, .landing-journey, .landing-cta { margin-top: 14px; padding: 0 10px; }
      .landing-start-section .card, .landing-journey .card { padding: 16px !important; border-radius: 19px; }
      .landing-feature-grid { gap: 9px; margin-top: 12px; }
      .landing-feature { min-height: 0; gap: 10px; padding: 13px; border-radius: 15px; }
      .landing-feature-icon { flex-basis: 38px; width: 38px; height: 38px; font-size: 1.1rem; }
      .landing-feature strong { font-size: .9rem; }
      .landing-feature p { font-size: .78rem; line-height: 1.65; }
      .journey-step { min-height: 0; padding: 15px; border-radius: 16px; }
      .landing-cta-box { padding: 21px 14px; border-radius: 20px; }
      .landing-cta-box > div > .btn { flex: 1 1 100%; width: 100%; min-width: 0 !important; min-height: 46px; }
    }
    @media (max-width: 600px) and (max-height: 450px) {
      .landing-intro-book { width: min(54vw, 250px); height: min(58vh, 240px); min-height: 180px; transform: translateY(-8px); }
      .landing-intro-caption { bottom: -40px; }
    }
  </style>
  <div class="landing-intro" id="landingIntro" role="status" aria-live="polite">
    <div class="landing-intro-book" aria-label="كتاب النحو الأزهري">
      <div class="landing-intro-pages"></div>
      <div class="landing-intro-leaf" aria-hidden="true"></div>
      <div class="landing-intro-leaf" aria-hidden="true"></div>
      <div class="landing-intro-leaf" aria-hidden="true"></div>
      <div class="landing-intro-page">
        <img src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" />
      </div>
      <div class="landing-intro-cover">
        <span class="landing-intro-ornament" aria-hidden="true">✦</span>
        <h1>النحو الأزهري</h1>
        <p>مع محمد يوسف</p>
        <span class="landing-intro-ornament" aria-hidden="true">۞</span>
      </div>
      <p class="landing-intro-caption">أهلاً بك في رحلتك التعليمية مع الأستاذ محمد يوسف</p>
    </div>
    <div class="landing-intro-flash" aria-hidden="true"></div>
  </div>
  <div class="landing-intro-content" id="landingIntroContent">${renderLanding(settings)}</div>
  <script>
    (function () {
      document.body.classList.add("landing-intro-active");
      var intro = document.getElementById("landingIntro");
      var content = document.getElementById("landingIntroContent");
      var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(function () {
        intro?.remove();
        content?.classList.add("is-visible");
        document.body.classList.remove("landing-intro-active");
      }, reducedMotion ? 1500 : 5800);
    })();
  </script>`;
}

function renderStudentAuth(settings, authTab, step, draft, error, notice) {
  const gradeOpts = GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("");
  const trackOpts = TRACKS.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
  const govOpts = EGYPT_GOVERNORATES.map(gv => `<option value="${esc(gv)}">${esc(gv)}</option>`).join("");

  if (authTab === "login") {
    return `
    <div class="split-auth">
      <div class="promo-pane">
        <div>
          <h2 style="font-size:1.32rem; font-weight:900;">انضم الآن لمجتمع طلاب الثانوية الأزهرية</h2>
          <p style="margin-top:10px; font-size:0.92rem; opacity:0.95;">تعلم اللغة العربية وفروعها السبعة بأسلوب منظم في ${PLATFORM_NAME}.</p>
        </div>
        <img class="promo-img" src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" onerror="this.style.display='none';" />
      </div>
      <div class="card" style="margin-bottom:0;">
        <h2 style="text-align:center; font-weight:900; margin-bottom:6px;">أهلاً تاني! جاهز للمذاكرة؟</h2>
        <p class="muted" style="text-align:center; font-size:0.86rem; margin-bottom:14px;">ادخل على حسابك برقم الهاتف وكلمة السر (جلسة واحدة نشطة لكل حساب)، أو أدخل كود السنتر لفتح المنصة فوراً.</p>
        <div style="display:flex; gap:8px; justify-content:center; margin-bottom:16px; border-bottom:1px solid var(--bdr); padding-bottom:10px; flex-wrap:wrap;">
          <a class="btn btn-blue btn-sm" href="/student?tab=login">تسجيل الدخول برقم الهاتف</a>
          <a class="btn btn-teal btn-sm" href="/student?tab=center">دخول بكود السنتر</a>
          <a class="btn btn-out btn-sm" href="/student?tab=register&step=1">إنشاء حساب جديد</a>
        </div>
        ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
        ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}
        <form method="post" action="/student/login" autocomplete="off">
          <div class="field"><label>رقم الهاتف</label><input name="phone" type="tel" required autocomplete="off" placeholder="01xxxxxxxxx" /></div>
          <div class="field"><label>كلمة السر (8 أحرف على الأقل)</label><input name="password" type="password" required autocomplete="new-password" minlength="8" placeholder="••••••••" /></div>
          <div style="margin-bottom:14px;"><a href="/student?tab=forgot" style="font-size:0.85rem; font-weight:800; color:var(--accent);">هل نسيت كلمة السر؟ اضغط هنا</a></div>
          <button type="submit" class="btn btn-blue" style="width:100%;">تسجيل الدخول</button>
        </form>
      </div>
    </div>`;
  }

  if (authTab === "center") {
    return `
    <div class="split-auth">
      <div class="promo-pane gold-mode">
        <div>
          <h2 style="font-size:1.32rem; font-weight:900;">دخول طلاب السنتر بكود التفعيل</h2>
          <p style="margin-top:10px; font-size:0.92rem; opacity:0.95;">أدخل اسمك الرباعي وبياناتك وكلمة السر وكود السنتر (MY متبوعاً بثلاثة أرقام) لمرة واحدة لفتح المنصة.</p>
        </div>
        <img class="promo-img" src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" onerror="this.style.display='none';" />
      </div>
      <div class="card" style="margin-bottom:0;">
        <h2 style="font-weight:900; margin-bottom:8px;">تفعيل المنصة بكود السنتر</h2>
        <p class="muted" style="font-size:0.86rem; margin-bottom:14px;">كلمة السر إجبارية هنا وتُحفظ في ملفك لدى الأدمن.</p>
        ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
        ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}
        <form method="post" action="/student/center-login" id="centerRegistrationForm" autocomplete="off">
          <div class="field"><label>كود السنتر الخاص به *</label><input name="center_code" id="centerCodeInput" type="text" required autocomplete="off" placeholder="MY123" /></div>
          <div class="field"><label>اسم الطالب رباعي *</label><input name="name" type="text" required autocomplete="off" placeholder="الاسم الرباعي بالكامل" /></div>
          <div class="field"><label>رقم هاتف الطالب *</label><input name="phone" type="tel" required autocomplete="off" placeholder="01xxxxxxxxx" /></div>
          <div class="grid2">
            <div class="field"><label>الصف الدراسي *</label><select name="grade">${gradeOpts}</select></div>
            <div class="field"><label>الشعبة *</label><select name="track">${trackOpts}</select></div>
          </div>
          <div class="field"><label>رقم هاتف ولي الأمر (يجب أن يختلف عن رقم الطالب) *</label><input name="parent_phone" id="centerParentPhone" type="tel" required autocomplete="off" placeholder="01xxxxxxxxx" /></div>
          <div class="field"><label>اسم السنتر الذي انت فيه *</label><input name="center_name" type="text" required autocomplete="off" placeholder="اكتب اسم السنتر" /></div>
          <div class="field"><label>كلمة السر (8 أحرف على الأقل) *</label><input name="password" type="password" required autocomplete="new-password" minlength="8" placeholder="أدخل كلمة سر لحسابك" /></div>
          <button type="submit" class="btn btn-teal" style="width:100%;">فتح المنصة بكود السنتر</button>
        </form>
        <script>
          (function () {
            const form = document.getElementById("centerRegistrationForm");
            const codeInput = document.getElementById("centerCodeInput");
            const phoneInput = form?.querySelector('input[name="phone"]');
            const parentInput = document.getElementById("centerParentPhone");
            form?.addEventListener("submit", function (event) {
              const studentPhone = (phoneInput?.value || "").replace(/\s+/g, "").trim();
              const parentPhone = (parentInput?.value || "").replace(/\s+/g, "").trim();
              if (studentPhone && parentPhone && studentPhone === parentPhone) {
                event.preventDefault();
                alert("رقم ولي الأمر يجب أن يكون مختلفاً عن رقم هاتف الطالب.");
                parentInput?.focus();
                return;
              }
              if (codeInput?.value && !/^MY[0-9]{3}$/i.test(codeInput.value) && !/^MO[0-9]+$/i.test(codeInput.value)) {
                event.preventDefault();
                alert("كود السنتر الجديد يكون MY متبوعاً بثلاثة أرقام.");
                codeInput?.focus();
              }
            });
          })();
        </script>
        <div style="margin-top:14px; text-align:center; font-size:0.86rem;">
          <a href="/student?tab=login" style="color:var(--accent); font-weight:800;">العودة لتسجيل الدخول العادي</a>
        </div>
      </div>
    </div>`;
  }

  if (authTab === "forgot") {
    const resetSupportUrl = `https://wa.me/${normalizeWaPhone(settings.admin_whatsapp)}`;
    return `
    <div class="card" style="max-width:520px; margin:24px auto;">
      <h2 style="font-weight:900; margin-bottom:8px;">استعادة كلمة السر</h2>
      <p class="muted" style="font-size:0.9rem; margin-bottom:14px;">أوقفنا الاستعادة الذاتية مؤقتاً لأن التحقق برقم ولي الأمر وحده لا يحمي الحساب بشكل كافٍ. تواصل مع الإدارة لإعادة تعيين كلمة السر يدوياً.</p>
      ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
      ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}
      <a class="btn btn-teal" href="${esc(resetSupportUrl)}" target="_blank" rel="noopener noreferrer" style="width:100%;">التواصل مع الإدارة</a>
      <div style="margin-top:12px; text-align:center;"><a href="/student?tab=login" style="font-weight:800; color:var(--accent); font-size:0.86rem;">العودة لتسجيل الدخول</a></div>
    </div>`;
  }

  const isStep2 = step === 2;
  const fullName = `${draft.first_name || ""} ${draft.second_name || ""} ${draft.third_name || ""} ${draft.fourth_name || ""}`.trim();
  return `
  <div class="split-auth">
    <div class="promo-pane gold-mode">
      <div>
        <h2 style="font-size:1.32rem; font-weight:900;">طلب إنشاء حساب طالب جديد</h2>
        <p style="margin-top:10px; font-size:0.92rem; opacity:0.95;">أدخل اسمك الرباعي وبياناتك بدقة ورقم ولي الأمر يجب أن يكون مختلفاً عن رقم الطالب.</p>
      </div>
      <img class="promo-img" src="${esc(settings.teacher_image)}" alt="الأستاذ محمد يوسف" onerror="this.style.display='none';" />
    </div>
    <div class="card" style="margin-bottom:0;">
      <div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:800; color:var(--accent);">
        <span>الخطوة ${isStep2 ? "الثانية" : "الأولى"}</span>
        <span>${isStep2 ? "70%" : "35%"}</span>
      </div>
      <div class="step-track"><div class="step-fill" style="width:${isStep2 ? "70%" : "35%"};"></div></div>
      ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
      ${!isStep2 ? `
        <form method="get" action="/student" autocomplete="off">
          <input type="hidden" name="tab" value="register" />
          <input type="hidden" name="step" value="2" />
          <div class="grid2">
            <div class="field"><label>الاسم الأول *</label><input name="first_name" type="text" value="${esc(draft.first_name)}" autocomplete="off" required /></div>
            <div class="field"><label>الاسم الثاني *</label><input name="second_name" type="text" value="${esc(draft.second_name)}" autocomplete="off" required /></div>
            <div class="field"><label>الاسم الثالث *</label><input name="third_name" type="text" value="${esc(draft.third_name)}" autocomplete="off" required /></div>
            <div class="field"><label>الاسم الرابع *</label><input name="fourth_name" type="text" value="${esc(draft.fourth_name)}" autocomplete="off" required /></div>
          </div>
          <div class="field"><label>رقم هاتف الطالب *</label><input name="phone" type="tel" value="${esc(draft.phone)}" autocomplete="off" required placeholder="01xxxxxxxxx" /></div>
          <button type="submit" class="btn btn-blue" style="width:100%;">التالي</button>
        </form>
      ` : `
        <form method="post" action="/student/register" id="registerStep2Form" autocomplete="off">
          <input type="hidden" name="full_name" value="${esc(fullName)}" />
          <input type="hidden" name="phone" value="${esc(draft.phone)}" />
          <div class="field"><label>الاسم الرباعي</label><input type="text" value="${esc(fullName)}" readonly /></div>
          <div class="field"><label>الصف الدراسي *</label><select name="grade">${gradeOpts}</select></div>
          <div class="field"><label>الشعبة *</label><select name="track">${trackOpts}</select></div>
          <div class="field"><label>رقم هاتف ولي الأمر (يجب أن يختلف عن رقم الطالب) *</label><input name="parent_phone" id="regParentPhone" type="tel" required autocomplete="off" placeholder="01xxxxxxxxx" /></div>
          <div class="grid2">
            <div class="field"><label>المحافظة *</label><select name="governorate" required>${govOpts}</select></div>
            <div class="field"><label>كلمة السر (8 أحرف على الأقل) *</label><input name="password" type="password" required autocomplete="new-password" minlength="8" /></div>
          </div>
          <button type="submit" class="btn btn-teal" style="width:100%;">إتمام إنشاء الحساب</button>
        </form>
        <script>
          (function () {
            const stPhone = ${safeJsonForScript(String(draft.phone || "").trim())};
            const f = document.getElementById("registerStep2Form");
            const pEl = document.getElementById("regParentPhone");
            f?.addEventListener("submit", function (e) {
              if ((pEl?.value || "").trim() === stPhone) {
                e.preventDefault();
                alert("يجب أن يكون رقم هاتف ولي الأمر مختلفاً عن رقم هاتف الطالب.");
              }
            });
          })();
        </script>
      `}
      <div style="margin-top:14px; text-align:center; font-size:0.86rem;">
        لديك حساب بالفعل؟ <a href="/student?tab=login" style="color:var(--accent); font-weight:800;">تسجيل الدخول</a>
      </div>
    </div>
  </div>`;
}

function renderStudentDash(settings, student, state) {
  const isCenterStudent = Boolean(student.is_center_student || student.center_code);
  const subscribedBranches = isCenterStudent
    ? [...BRANCHES]
    : (Array.isArray(student.branches) ? student.branches.map(String).filter(Boolean) : []);
  const unlocked = new Set(subscribedBranches);
  const unlockedCount = unlocked.size;
  const totalBranches = BRANCHES.length;
  const progressPct = Math.round((unlockedCount / totalBranches) * 100);
  const clipTop = Math.max(0, 100 - progressPct);

  const section = state.section || "dashboard";
  const branchParam = state.branch || "";
  const forumBranchParam = subscribedBranches.includes(state.forumBranch)
    ? String(state.forumBranch)
    : (subscribedBranches[0] || "");
  const lectureId = state.lectureId || "";
  const examIdParam = state.examId || "";
  const error = state.error || "";
  const notice = state.notice || "";

  const allLectures = sortLectures((state.lectures || []).filter(lecture =>
    lectureMatchesStudentGroup(lecture, student)
  ));
  const visibleLectureIds = new Set(allLectures.map(lecture => String(lecture.id)));
  const allExams = (state.exams || []).filter(exam =>
    examMatchesStudentGroup(exam, student) &&
    (!exam.lecture_id || visibleLectureIds.has(String(exam.lecture_id)))
  );
  const mySubmissions = state.submissions || [];
  const myDrafts = state.drafts || [];
  const myWatchedSet = new Set((state.watched || []).map(w => String(w.lecture_id)));
  const activeDiscounts = (state.discounts || []).filter(d => !d.used);
  const allForumPosts = (state.forumPosts || []).slice().sort((a, b) =>
    String(b.created_at || "").localeCompare(String(a.created_at || ""))
  );
  const myRecitationResults = (state.recitationResults || []).slice().sort((a, b) =>
    String(b.updated_at || "").localeCompare(String(a.updated_at || ""))
  );

  const solvedExamIds = new Set(mySubmissions.map(s => String(s.exam_id)));

  function getLessonHomework(lecId) {
    return allExams.find(ex => String(ex.lecture_id || "") === String(lecId));
  }

  function isLectureUnlockedForStudent(branchList, idx) {
    if (isCenterStudent) return true;
    if (idx === 0) return true;
    const prevLec = branchList[idx - 1];
    const prevHw = getLessonHomework(prevLec.id);
    if (!prevHw) return true;
    return solvedExamIds.has(String(prevHw.id));
  }

  function buildPlayerFromUrl(videoUrl, lectureId = "", customItemIndex = -1) {
    const cleanUrl = getVideoSourceUrl(videoUrl);
    if (!cleanUrl) return "";

    const pdfViewerUrl = getPdfViewerUrl(cleanUrl);
    if (pdfViewerUrl) {
      return `<iframe title="عارض ملف PDF" src="${esc(pdfViewerUrl)}" loading="lazy" referrerpolicy="no-referrer" allowfullscreen></iframe>`;
    }

    if (isYoutubeUrl(cleanUrl)) {
      const youtubeId = extractYoutubeId(cleanUrl);
      if (!youtubeId) return "";
      return `<iframe title="مشغل الفيديو" src="https://www.youtube-nocookie.com/embed/${esc(youtubeId)}?controls=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&fs=1&hl=ar&cc_lang_pref=ar" allow="encrypted-media; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation"></iframe>`;
    }

    if (isVdoCipherUrl(cleanUrl)) {
      return `<iframe title="مشغل الفيديو" src="${esc(cleanUrl)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }

    if (lectureId && isDirectVideoUrl(cleanUrl)) {
      const itemQuery = Number.isInteger(customItemIndex) && customItemIndex >= 0
        ? `&item_index=${customItemIndex}`
        : "";
      return `<video controls controlsList="nodownload noremoteplayback" disablePictureInPicture playsinline preload="metadata" oncontextmenu="return false" ondragstart="return false"><source src="/api/student/video?lecture_id=${encodeURIComponent(lectureId)}${itemQuery}" /></video>`;
    }

    return "";
  }

  function buildPlayerEmbed(lec) {
    const html = buildPlayerFromUrl(lec.video_url, lec.id);
    if (html) return html;
    return `<div class="msg-err" style="margin:0;">${lec.video_url ? "هذا الرابط غير متاح للعرض داخل المنصة." : "لم تتم إضافة محتوى لهذه المحاضرة بعد."}</div>`;
  }

  const courseCardSettings = settings.course_cards || {};
  const orderedCourseBranches = [...BRANCHES].sort((a, b) =>
    Number(courseCardSettings[a]?.order_num || BRANCHES.indexOf(a) + 1) -
    Number(courseCardSettings[b]?.order_num || BRANCHES.indexOf(b) + 1)
  );
  const branchCardsHtml = orderedCourseBranches.map(br => {
    const courseCard = courseCardSettings[br] || {};
    const isUnlocked = unlocked.has(br);
    const brLectures = allLectures.filter(l => l.branch === br);
    const branchHref = isUnlocked
      ? `/student?section=branch&branch=${encodeURIComponent(br)}`
      : `/student?section=branch&branch=${encodeURIComponent(br)}`;
    return `
      <a class="course-card branch-card-link" href="${branchHref}" aria-label="فتح فرع ${esc(br)}">
        <div>
          <div class="course-banner">
            <div>
              <span class="pill" style="background:rgba(255,255,255,0.22); color:#fff;">${isUnlocked ? (isCenterStudent ? "مفعل سنتر ✓" : "مفعل ✓") : "مغلق 🔒"}</span>
              <div style="font-size:1.22rem; font-weight:900; margin-top:6px;">${esc(br)}</div>
              <div style="font-size:0.8rem; opacity:0.92;">${brLectures.length} محاضرة متاحة</div>
            </div>
            <div class="branch-teacher-visual" aria-hidden="true">
              <img src="${esc(courseCard.image_url || settings.teacher_image)}" alt="" style="width:${Math.max(60, Math.min(300, Number(courseCard.image_width || 94)))}px; height:${Math.max(70, Math.min(300, Number(courseCard.image_height || 112)))}px;" onerror="this.style.display='none';" />
              <div class="branch-held-book">${esc(br)}</div>
            </div>
          </div>
          <div class="course-body">
            <div class="course-title">منهج ${esc(br)} — ${esc(student.grade)} (${esc(student.track)})</div>
            <p class="muted" style="font-size:0.84rem; margin-bottom:12px;">
              ${isUnlocked ? "افتح المحاضرة واستعرض أقسامها ومحتواها وحل الواجب." : "هذا الفرع يحتاج إلى كود تفعيل خاص بالفرع لفتحه."}
            </p>
          </div>
        </div>
        <div style="padding:0 16px 16px;">
          <span class="btn ${isUnlocked ? "btn-blue" : "btn-teal"} btn-sm" style="width:100%;justify-content:center;">
            ${isUnlocked ? "دخول الفرع" : "تفعيل الفرع"}
          </span>
        </div>
      </a>
    `;
  }).join("");

  const branchDetailHtml = branchParam ? (() => {
    const canEnter = unlocked.has(branchParam);
    const list = allLectures.filter(l => l.branch === branchParam);
    const wmText = `${student.full_name} • ${student.phone}`;
    const denominator = Math.max(list.length, 99);
    const branchPaymentUrl = buildStudentPaymentWaUrl(
      settings,
      student,
      `تفعيل فرع ${branchParam}`,
      COURSE_PRICE_EGP,
      ["الطلب: تفعيل فرع كامل"]
    );

    return `
      <div class="jakh-week-banner">
        <div>
          <div style="font-size:1.34rem; font-weight:900;">فرع ${esc(branchParam)} — ${esc(student.grade)}</div>
          <div style="font-size:0.88rem; opacity:0.95; margin-top:2px;">${PLATFORM_NAME} • الشعبة: ${esc(student.track)}</div>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <span class="you-here-pill">أنت هنا</span>
          <div class="branch-book-card">
            <img src="${esc(settings.teacher_image)}" alt="أ. محمد يوسف" onerror="this.style.display='none';" />
            <div>
              <div style="font-weight:900; font-size:0.88rem;">أ. محمد يوسف</div>
              <div style="font-size:0.74rem; opacity:0.92;">${PLATFORM_NAME}</div>
            </div>
          </div>
        </div>
      </div>

      ${!canEnter ? `
        <div class="card">
          <div class="msg-err" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span>فرع ${esc(branchParam)} مغلق على حسابك حالياً.</span>
            <button type="button" class="btn btn-blue btn-sm" id="branchLockedPaymentBtn">الذهاب للدفع</button>
          </div>
        </div>
        <div class="lecture-accordion-list">
          ${list.length ? list.map((l, idx) => `
            <div class="lec-accordion-item">
              <button type="button" class="lec-accordion-header locked-lecture-prompt" data-lecture-title="${esc(l.title)}">
                <div class="lec-header-left">
                  <span class="lec-chevron-circle">🔒</span>
                  <span class="lec-counter-badge">(${Number(l.order_num) > 0 ? esc(l.order_num) : (idx + 1) * 10}/${denominator})</span>
                </div>
                <div class="lec-header-right">
                  <div class="lec-main-title">${esc(l.title)}</div>
                  <div class="lec-sub-icons"><span>مغلقة — اضغط للدفع والتفعيل</span></div>
                </div>
              </button>
            </div>
          `).join("") : `<div class="card"><p class="muted">لا توجد محاضرات مضافة لهذا الفرع حتى الآن.</p></div>`}
        </div>
        <div class="jakh-prayer-modal" id="branchPaymentModal" role="dialog" aria-modal="true" aria-labelledby="branchPaymentTitle">
          <div class="jakh-prayer-arch" style="min-height:300px;">
            <button type="button" class="jakh-prayer-close" id="branchPaymentClose" aria-label="إغلاق" style="position:absolute;top:24px;left:28px;">×</button>
            <div class="thuluth-phrase" style="position:relative;left:auto;top:auto;animation:jakhWordGlow 2.2s ease-in-out infinite alternate;margin-bottom:12px;">أنت جخ</div>
            <h2 id="branchPaymentTitle" class="jakh-prayer-text" style="font-size:1.45rem;">الذهاب للدفع وتفعيل فرع ${esc(branchParam)}؟</h2>
            <div class="jakh-prayer-actions">
              <a class="btn btn-blue" href="${esc(branchPaymentUrl)}" target="_blank" rel="noopener">نعم، الذهاب للدفع</a>
              <button type="button" class="jakh-prayer-hide" id="branchPaymentNo">لا، لاحقاً</button>
            </div>
          </div>
        </div>
        <script>
          (function () {
            const modal = document.getElementById("branchPaymentModal");
            const closeBtn = document.getElementById("branchPaymentClose");
            const noBtn = document.getElementById("branchPaymentNo");
            const openModal = function () { modal?.classList.add("open"); closeBtn?.focus(); };
            const closeModal = function () { modal?.classList.remove("open"); };
            document.getElementById("branchLockedPaymentBtn")?.addEventListener("click", openModal);
            document.querySelectorAll(".locked-lecture-prompt").forEach(function (button) {
              button.addEventListener("click", openModal);
            });
            closeBtn?.addEventListener("click", closeModal);
            noBtn?.addEventListener("click", closeModal);
            modal?.addEventListener("click", function (event) { if (event.target === modal) closeModal(); });
            document.addEventListener("keydown", function (event) {
              if (event.key === "Escape" && modal?.classList.contains("open")) closeModal();
            });
          })();
        </script>
      ` : `
        <div class="lecture-accordion-list" id="lecturesAccordion">
          ${list.length ? list.map((l, idx) => {
            const centerAccess = checkCenterStudentLectureAccess(student, l);
            const openByOrder = isLectureUnlockedForStudent(list, idx);
            const isLessonAccessible = centerAccess.allowed && openByOrder && !l.is_locked;

            const hw = getLessonHomework(l.id);
            const hwSub = hw ? mySubmissions.find(s => String(s.exam_id) === String(hw.id)) : null;
            const isSeen = myWatchedSet.has(String(l.id));
            const isInitiallyOpen = lectureId ? String(l.id) === String(lectureId) : (idx === 0 && isLessonAccessible);
            const stepNum = Number(l.order_num) > 0 ? Number(l.order_num) : (idx + 1) * 10;

            const absencePayUrl = buildStudentPaymentWaUrl(
              settings,
              student,
              `حصة غياب: ${l.title} (فرع ${l.branch})`,
              ABSENCE_LESSON_PRICE_EGP,
              ["سبب الفتح: تعويض غياب الحصة"]
            );

            const rawCustomItems = Array.isArray(l.custom_items) ? l.custom_items : [];
            const customItems = rawCustomItems.length > 0 ? rawCustomItems : [
              { title: "الكتاب", note: `ملخص ومذكرة ${l.title} في فرع ${l.branch}.`, url: "", image_url: "" },
              { title: "الشرح", note: "", url: l.video_url || "", image_url: "" },
              { title: "المذاكرة", note: `راجع قواعد وأمثلة ${l.title} ثم ابدأ حل الواجب.`, url: "", image_url: "" },
              { title: "حل المقالي", note: "اكتب سؤالك المقالي أو صوّر حلك ليراجعه الأستاذ محمد يوسف.", url: "", image_url: "" },
              { title: "حل الكتب", note: `تدريبات واختبارات الكتب الخارجية على ${l.title}.`, url: "", image_url: "" }
            ];

            let statusText = "📖 ✍️";
            if (l.is_locked) {
              statusText = "مقفولة من الإدارة";
            } else if (!centerAccess.allowed) {
              statusText = `مغلقة للغياب • الحصة بـ ${ABSENCE_LESSON_PRICE_EGP} ج`;
            } else if (!openByOrder) {
              statusText = "مغلق لحين تسليم واجب الدرس السابق";
            } else if (isSeen) {
              statusText = "✓ تمت المشاهدة";
            }

            return `
              <div class="lec-accordion-item ${isInitiallyOpen ? "is-open" : ""}" data-lec-id="${esc(l.id)}">
                <button type="button" class="lec-accordion-header" aria-expanded="${isInitiallyOpen}">
                  <div class="lec-header-left">
                    <span class="lec-chevron-circle">^</span>
                    <span class="lec-counter-badge">(${stepNum}/${denominator})</span>
                  </div>
                  <div class="lec-header-right">
                    <div class="lec-main-title">${esc(l.title)} ${isLessonAccessible ? "" : "🔒"}</div>
                    <div class="lec-sub-icons">
                      <span>${esc(statusText)}</span>
                    </div>
                  </div>
                </button>

                <div class="lec-accordion-body">
                  ${l.is_locked ? `
                    <div class="msg-err" style="margin-bottom:0;">هذه المحاضرة مقفولة من الإدارة حالياً.</div>
                  ` : (!centerAccess.allowed ? `
                    <div class="msg-err" style="margin-bottom:12px;">
                      لم يتم تسجيل حضورك في هذه الحصة بالسنتر. الحصة بـ <strong>${ABSENCE_LESSON_PRICE_EGP} ج</strong> لفتحها.
                    </div>
                    <a class="btn btn-blue" href="${esc(absencePayUrl)}" target="_blank" rel="noopener">دفع (${ABSENCE_LESSON_PRICE_EGP} ج) عبر واتساب</a>
                  ` : (!openByOrder ? `
                    <div class="msg-err" style="margin-bottom:0;">هذا الدرس مغلق حالياً. يجب حل وتسليم واجب الدرس السابق أولاً لفتح هذا الدرس.</div>
                  ` : `
                    <div class="sub-topic-list">
                      ${customItems.map((ci, cIdx) => {
                        const itemTitle = String(ci.title || "عنصر");
                        const itemNote = String(ci.note || "");
                        const itemUrl = String(ci.url || "");
                        const playerUrl = itemUrl || (itemTitle.includes("شرح") ? String(l.video_url || "") : "");
                        const itemImg = String(ci.image_url || "");
                        const playerHtml = itemUrl
                          ? buildPlayerFromUrl(itemUrl, l.id, itemUrl === String(l.video_url || "") ? -1 : cIdx)
                          : (itemTitle.includes("شرح") ? buildPlayerEmbed(l) : "");
                        const isEmbeddedVideo = isYoutubeUrl(playerUrl) || isVdoCipherUrl(playerUrl);
                        const isFirstOpen = isInitiallyOpen && cIdx === 0;

                        return `
                          <div class="sub-topic-card ${isFirstOpen ? "sub-open" : ""}">
                            <button type="button" class="sub-topic-head">
                              <span>${esc(itemTitle)}</span>
                              <span class="sub-topic-left"><span>^</span><span>عرض</span></span>
                            </button>
                            <div class="sub-topic-panel">
                              ${itemNote ? `<p class="muted" style="font-size:0.9rem; margin-bottom:10px;">${esc(itemNote)}</p>` : ""}
                              ${itemImg ? `<img class="ticket-img-thumb" src="${esc(itemImg)}" alt="${esc(itemTitle)}" onerror="this.style.display='none';" style="margin-bottom:10px;" />` : ""}
                              ${playerHtml ? `
                                <div class="secure-player-box ${isPdfUrl(playerUrl) ? "secure-pdf-box" : ""}">
                                  <div class="watermark-layer">
                                    <span class="watermark-tag">${esc(wmText)}</span>
                                  </div>
                                  ${playerHtml}
                                  ${isEmbeddedVideo ? `<div class="player-link-shield" aria-hidden="true"></div>` : ""}
                                  <button type="button" class="player-size-btn" title="تكبير أو تصغير المحتوى" aria-label="تكبير أو تصغير المحتوى">⛶</button>
                                </div>
                              ` : ""}
                              ${itemUrl && isPdfUrl(itemUrl) ? `<a class="btn btn-out btn-sm" href="${esc(getPdfViewerUrl(itemUrl))}" target="_blank" rel="noopener noreferrer" style="margin-top:8px;">فتح ملف PDF في نافذة جديدة</a>` : ""}
                              ${itemUrl && !playerHtml ? `<div class="msg-err" style="margin:0;">تعذر عرض هذا الرابط. لملفات Google Drive، تأكد من تفعيل مشاركة «أي شخص لديه الرابط».</div>` : ""}
                              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
                                ${hw
                                  ? (hwSub
                                    ? `<a class="btn btn-teal btn-sm" href="/student?section=results">نتيجة الواجب (${hwSub.pct}%)</a>`
                                    : `<a class="btn btn-blue btn-sm" href="/student?section=solve-exam&exam_id=${encodeURIComponent(hw.id)}">حل واجب المحاضرة</a>`
                                  )
                                  : ""
                                }
                              </div>
                            </div>
                          </div>
                        `;
                      }).join("")}
                    </div>
                  `))}
                </div>
              </div>
            `;
          }).join("") : `<div class="card"><p class="muted">لا توجد محاضرات مضافة لهذا الفرع حتى الآن.</p></div>`}
        </div>

        <script>
          (function () {
            const root = document.getElementById("lecturesAccordion");
            if (!root) return;
            root.querySelectorAll(".lec-accordion-header").forEach(function (btn) {
              btn.addEventListener("click", function () {
                const item = btn.closest(".lec-accordion-item");
                if (!item) return;
                const willOpen = !item.classList.contains("is-open");
                item.classList.toggle("is-open", willOpen);
                btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
              });
            });
            root.querySelectorAll(".sub-topic-head").forEach(function (sBtn) {
              sBtn.addEventListener("click", function () {
                const card = sBtn.closest(".sub-topic-card");
                if (!card) return;
                card.classList.toggle("sub-open");
              });
            });
          })();
        </script>
      `}
    `;
  })() : "";

  const solveExamHtml = (() => {
    const ex = allExams.find(x => String(x.id) === String(examIdParam));
    if (!ex) {
      return `<div class="card"><div class="msg-err">الواجب أو الاختبار المطلوب غير موجود.</div><a class="btn btn-blue btn-sm" href="/student?section=exams">العودة لقائمة الواجبات</a></div>`;
    }
    const linkedLecture = allLectures.find(lecture => String(lecture.id) === String(ex.lecture_id || ""));
    if (linkedLecture?.is_locked || (ex.lecture_id && !linkedLecture)) {
      return `<div class="card"><div class="msg-err">هذا الواجب مرتبط بمحاضرة مقفولة حالياً.</div><a class="btn btn-blue btn-sm" href="/student?section=exams">العودة لقائمة الواجبات</a></div>`;
    }
    const existingSub = mySubmissions.find(s => String(s.exam_id) === String(ex.id));
    if (existingSub) {
      return `
        <div class="card">
          <div class="msg-ok">تم تسليم هذا الواجب/الاختبار مسبقاً ولا يمكن حله مرة أخرى (يُحل مرة واحدة فقط).</div>
          <a class="btn btn-teal" href="/student?section=results">الانتقال إلى نتائجي</a>
        </div>
      `;
    }
    const questions = Array.isArray(ex.questions) ? ex.questions : [];
    const draftDoc = myDrafts.find(d => String(d.exam_id) === String(ex.id));
    const savedAnswers = Array.isArray(draftDoc?.answers) ? draftDoc.answers : [];

    return `
      <div class="card exam-player" id="examPlayer">
        <div class="exam-player-head">
          <div>
            <span class="pill pill-ok">${esc(ex.branch || "عام")}</span>
            <span class="exam-type-badge">${ex.exam_type === "comprehensive" ? "📚 امتحان شامل" : "✍️ اختبار تفاعلي"}</span>
            <h2 style="font-weight:900; margin-top:7px;">${esc(ex.title)}</h2>
            <div class="exam-player-summary">
              <span>${questions.length} سؤال</span><span aria-hidden="true">•</span>
              <span>${esc(ex.grade || student.grade)}${ex.track ? ` • ${esc(ex.track)}` : ""}</span>
              <span aria-hidden="true">•</span><span>محاولة واحدة</span>
            </div>
          </div>
          <div class="exam-progress-wrap">
            ${questions.length ? `
              <div class="exam-progress-copy"><span id="examProgressLabel">السؤال 1 من ${questions.length}</span><span id="examAnsweredCount">أجبت 0 من ${questions.length}</span></div>
              <div class="exam-progress-track" role="progressbar" aria-label="تقدم الإجابة" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="0">
                <div class="exam-progress-fill" id="examProgressFill"></div>
              </div>
            ` : `<span class="muted">لا توجد أسئلة لهذا الامتحان حالياً.</span>`}
          </div>
        </div>

        ${draftDoc ? `<div class="msg-ok">تم استرجاع إجابات المسودة، أكمل من السؤال الذي تريده.</div>` : ""}
        ${questions.length ? `
        <nav class="exam-question-nav" id="examQuestionNav" aria-label="التنقل بين الأسئلة">
          ${questions.map((_, qi) => `<button type="button" class="exam-question-jump ${qi === 0 ? "is-current" : ""}" data-exam-go="${qi}" aria-label="الانتقال إلى السؤال ${qi + 1}" ${qi === 0 ? 'aria-current="step"' : ""}>${qi + 1}</button>`).join("")}
        </nav>
        <form method="post" action="/student/exam-action" id="solveExamForm">
          <input type="hidden" name="exam_id" value="${esc(ex.id)}" />
          <input type="hidden" name="action_type" id="examActionType" value="finish" />
          ${questions.map((q, qi) => {
            const chosen = savedAnswers[qi] !== undefined && savedAnswers[qi] !== null ? Number(savedAnswers[qi]) : -1;
            return `
              <section class="exam-question ${qi === 0 ? "is-current" : ""}" data-exam-question="${qi}" aria-label="السؤال ${qi + 1}">
                <h3 class="exam-question-title"><span class="exam-question-number">${qi + 1}</span><span>${esc(q.text || "")}</span></h3>
                ${q.image_url ? `<img class="ticket-img-thumb" src="${esc(q.image_url)}" alt="صورة السؤال" onerror="this.style.display='none';" />` : ""}
                <div class="exam-options">
                ${(Array.isArray(q.options) ? q.options : []).map((opt, oi) => `
                  <label class="exam-option ${chosen === oi ? "is-selected" : ""}">
                    <input type="radio" name="q_${qi}" value="${oi}" style="width:auto;" ${chosen === oi ? "checked" : ""} />
                    <span>${esc(opt)}</span>
                  </label>
                `).join("")}
                </div>
              </section>
            `;
          }).join("")}

          <div class="exam-player-actions">
            <button type="button" class="btn btn-out btn-sm" id="examPreviousBtn">→ السؤال السابق</button>
            <div class="exam-player-actions-group">
              <button type="button" id="btnResumeLater" class="btn btn-gold">حفظ واستكمال لاحقاً</button>
              <button type="button" id="btnFinishExam" class="btn btn-blue">تسليم الامتحان</button>
            </div>
            <button type="button" class="btn btn-out btn-sm" id="examNextBtn">السؤال التالي ←</button>
          </div>
        </form>
        ` : `<div class="exam-question-empty">لا توجد أسئلة صالحة في هذا الامتحان حالياً. تواصل مع الإدارة.</div>`}
      </div>
      <script>
        (function () {
          const form = document.getElementById("solveExamForm");
          const player = document.getElementById("examPlayer");
          if (!form || !player) return;
          const actInput = document.getElementById("examActionType");
          const questions = Array.from(player.querySelectorAll("[data-exam-question]"));
          const jumps = Array.from(player.querySelectorAll("[data-exam-go]"));
          const previousButton = document.getElementById("examPreviousBtn");
          const nextButton = document.getElementById("examNextBtn");
          const progressLabel = document.getElementById("examProgressLabel");
          const answeredCount = document.getElementById("examAnsweredCount");
          const progressTrack = player.querySelector(".exam-progress-track");
          const progressFill = document.getElementById("examProgressFill");
          let currentIndex = 0;

          function isAnswered(index) {
            return Boolean(form.querySelector('input[name="q_' + index + '"]:checked'));
          }

          function refreshExamProgress() {
            const answered = questions.reduce((count, _, index) => count + (isAnswered(index) ? 1 : 0), 0);
            if (progressLabel) progressLabel.textContent = "السؤال " + (currentIndex + 1) + " من " + questions.length;
            if (answeredCount) answeredCount.textContent = "أجبت " + answered + " من " + questions.length;
            if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(answered));
            if (progressFill) progressFill.style.width = (questions.length ? answered / questions.length * 100 : 0) + "%";
            jumps.forEach(function (button, index) {
              const selected = index === currentIndex;
              button.classList.toggle("is-current", selected);
              button.classList.toggle("is-answered", isAnswered(index));
              if (selected) button.setAttribute("aria-current", "step");
              else button.removeAttribute("aria-current");
            });
            if (previousButton) previousButton.disabled = currentIndex === 0;
            if (nextButton) nextButton.disabled = currentIndex >= questions.length - 1;
          }

          function showQuestion(index) {
            if (!questions.length) return;
            currentIndex = Math.max(0, Math.min(questions.length - 1, index));
            questions.forEach(function (question, questionIndex) {
              question.classList.toggle("is-current", questionIndex === currentIndex);
            });
            refreshExamProgress();
          }

          player.classList.add("is-enhanced");
          jumps.forEach(function (button) {
            button.addEventListener("click", function () {
              showQuestion(Number(button.getAttribute("data-exam-go")));
            });
          });
          previousButton?.addEventListener("click", function () { showQuestion(currentIndex - 1); });
          nextButton?.addEventListener("click", function () { showQuestion(currentIndex + 1); });
          form.querySelectorAll('input[type="radio"]').forEach(function (input) {
            input.addEventListener("change", function () {
              const question = input.closest("[data-exam-question]");
              question?.querySelectorAll(".exam-option").forEach(function (option) {
                option.classList.toggle("is-selected", option.contains(input));
              });
              refreshExamProgress();
            });
          });
          showQuestion(0);

          document.getElementById("btnResumeLater")?.addEventListener("click", function () {
            actInput.value = "save";
            form.submit();
          });
          document.getElementById("btnFinishExam")?.addEventListener("click", function () {
            for (let i = 0; i < questions.length; i++) {
              if (!form.querySelector('input[name="q_' + i + '"]:checked')) {
                showQuestion(i);
                alert("أكمل الإجابة عن كل الأسئلة قبل تسليم الامتحان، أو احفظه كمسودة لتكمل لاحقاً.");
                return;
              }
            }
            const ok = confirm("هل أنت متأكد من تسليم الامتحان؟ لن تتمكن من تعديل إجاباتك بعد التسليم.");
            if (!ok) return;
            actInput.value = "finish";
            form.submit();
          });
        })();
      </script>
    `;
  })();

  const examsListHtml = allExams.map(ex => {
    const prev = mySubmissions.find(s => String(s.exam_id) === String(ex.id));
    const draftDoc = myDrafts.find(d => String(d.exam_id) === String(ex.id));
    const examStatus = prev ? "done" : draftDoc ? "draft" : "pending";
    const qCount = Array.isArray(ex.questions) ? ex.questions.length : 0;
    const linkedLecture = allLectures.find(lecture => String(lecture.id) === String(ex.lecture_id || ""));
    return `
      <article class="student-exam-card" data-exam-status="${examStatus}">
        <div>
          <div class="student-exam-card-top">
            <span class="pill pill-ok">${esc(ex.branch || "عام")}</span>
            <span class="exam-type-badge">${ex.exam_type === "comprehensive" ? "📚 شامل" : "✍️ اختبار"}</span>
            <span class="pill ${prev ? "pill-ok" : "pill-warn"}">${prev ? "تم التسليم" : draftDoc ? "محفوظ كمسودة" : "بانتظار الحل"}</span>
          </div>
          <h3 class="student-exam-card-title">${esc(ex.title || "امتحان")}</h3>
          <div class="muted" style="font-size:.84rem;line-height:1.9;">
            ${linkedLecture ? `مرتبط بحصة: ${esc(linkedLecture.title)} • ` : ""}
            ${esc(ex.grade || student.grade)}${ex.track ? ` • ${esc(ex.track)}` : ""} • ${qCount} ${qCount === 1 ? "سؤال" : "أسئلة"}
          </div>
        </div>
        <div class="student-exam-card-bottom">
          <span class="muted" style="font-size:.8rem;">${linkedLecture ? esc(linkedLecture.grade || student.grade) : esc(student.grade)}</span>
          ${prev
            ? `<a class="btn btn-teal btn-sm" href="/student?section=results">تم التسليم (${prev.pct}%) — عرض النتيجة</a>`
            : `<a class="btn btn-blue btn-sm" href="/student?section=solve-exam&exam_id=${encodeURIComponent(ex.id)}">${draftDoc ? "استكمال الحل" : "بدء الحل"}</a>`
          }
        </div>
      </article>
    `;
  }).join("") || `<div class="card"><p class="muted">لا توجد امتحانات أو واجبات متاحة حالياً.</p></div>`;

  const resultsHtml = mySubmissions.slice().reverse().map(sub => {
    const details = Array.isArray(sub.details) ? sub.details : [];
    const wrongItems = details.filter(d => !d.is_correct);
    const pct = Number(sub.pct ?? Math.round(((Number(sub.score || 0)) / Math.max(1, Number(sub.total || 1))) * 100));
    const wrongCount = Number(sub.wrong_count ?? (Number(sub.total || 0) - Number(sub.score || 0)));

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
          <div>
            <span class="pill pill-ok">${esc(sub.branch || "عام")}</span>
            <h3 style="font-weight:900; margin-top:4px;">${esc(sub.exam_title || "اختبار")}</h3>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="pill pill-ok">النسبة: ${pct}%</span>
            <span class="pill pill-ok">صح: ${esc(sub.score)} / ${esc(sub.total)}</span>
            <span class="pill pill-err">أخطاء: ${wrongCount}</span>
          </div>
        </div>

        ${wrongItems.length === 0
          ? `<div class="msg-ok" style="margin-bottom:0;">ممتاز! لم تخطئ في أي سؤال في هذا الاختبار.</div>`
          : `
            <div style="font-weight:900; margin:10px 0 6px; color:var(--err);">الأسئلة التي أخطأت فيها وإجاباتها الصحيحة:</div>
            ${wrongItems.map((w, idx) => `
              <div class="row" style="display:block; border-color:rgba(239,68,68,0.35);">
                <div style="font-weight:800;">${idx + 1}. ${esc(w.question)}</div>
                <div style="font-size:0.86rem; color:var(--err); margin-top:4px;">إجابتك: ${esc(w.student_answer || "لم تُجب")}</div>
                <div style="font-size:0.86rem; color:var(--accent); font-weight:800; margin-top:2px;">الإجابة الصحيحة: ${esc(w.correct_answer || "")}</div>
              </div>
            `).join("")}
          `
        }
      </div>
    `;
  }).join("") || `<div class="card"><p class="muted">لم تُسلّم أي واجب أو اختبار حتى الآن.</p></div>`;

  const forumBranchPosts = allForumPosts.filter(p => String(p.branch || "") === String(forumBranchParam));
  const forumPostsHtml = forumBranchPosts.map(p => `
    <article class="row forum-post-card student-forum-post" data-forum-replied="${Boolean(p.reply || p.reply_image_url || p.reply_audio_url)}">
      <div class="forum-post-head">
        <div class="forum-post-author">
          <span class="forum-sender-tag forum-student-tag">مشاركة طالب</span>
          <span class="pill pill-ok">${esc(p.branch)}</span>
          <strong>${esc(p.student_name || "طالب")}</strong>
          <span class="muted" style="font-size:0.8rem;">${esc(p.student_grade || "")}</span>
        </div>
        <time class="forum-post-date muted" datetime="${esc(p.created_at || "")}">${esc((p.created_at || "").slice(0, 16).replace("T", " "))}</time>
      </div>
      <p class="forum-question-text">${esc(p.message || "")}</p>
      ${p.image_url ? `<img class="ticket-img-thumb" src="${esc(p.image_url)}" alt="صورة مرفقة بالمشاركة" onerror="this.style.display='none';" />` : ""}
      ${p.reply || p.reply_image_url || p.reply_audio_url
        ? `<section class="forum-reply-panel" aria-label="رسالة من المشرف">
            <div class="forum-reply-heading">
              <span class="forum-reply-icon" aria-hidden="true">✓</span>
              <div>
                <strong class="forum-sender-tag forum-team-tag">رسالة من المشرف</strong>
                <div class="forum-reply-author">${esc(p.replied_by || "فريق الإدارة")}</div>
              </div>
            </div>
            ${p.reply ? `<div class="forum-admin-reply">${esc(p.reply)}</div>` : ""}
            ${p.reply_image_url ? `<img class="ticket-img-thumb" src="${esc(p.reply_image_url)}" alt="صورة مرفقة برسالة المشرف" />` : ""}
            ${p.reply_audio_url ? `<audio class="student-listen-only" controls controlsList="nodownload noplaybackrate" disablePictureInPicture preload="none" src="${esc(p.reply_audio_url)}" oncontextmenu="return false" style="display:block; width:min(100%,520px); margin-top:8px;"></audio>` : ""}
          </section>`
        : `<div class="forum-pending-reply"><span aria-hidden="true">⏳</span> وصلت مشاركتك، وفي انتظار رد المشرف.</div>`
      }
    </article>
  `).join("") || `<div class="forum-empty-state"><span aria-hidden="true">💬</span><strong>لسه مفيش مشاركات في منتدى ${esc(forumBranchParam)}</strong><p class="muted">ابدأ الحوار بسؤالك أو بمعلومة مفيدة لزملائك.</p></div>`;

  const waTargetDigits = normalizeWaPhone(settings.admin_whatsapp || settings.vodafone_number || "01066329782");
  const discountLookupPayload = activeDiscounts.map(d => ({
    code: String(d.code || "").trim().toUpperCase(),
    amount: Number(d.amount || 0)
  }));

  const lectureSelectOptions = allLectures.map(l =>
    `<option value="${esc(l.title)} (${esc(l.branch)})">محاضرة: ${esc(l.title)} — فرع ${esc(l.branch)}</option>`
  ).join("");

  let mainContentHtml = "";
  if (section === "dashboard") {
    mainContentHtml = `
      <div class="student-welcome-card" style="margin-bottom:18px;">
        <span class="pill pill-ok">بوابة الطالب الذكية</span>
        <h2 class="student-thuluth-title" style="margin-top:10px;">أهلاً بك يا ${esc(student.full_name)}</h2>
        <p class="muted" style="max-width:760px;margin-top:8px;font-size:0.9rem;line-height:1.9;">
          رحلتك في المنصة منظمة حول الدرس والواجب والمتابعة، من أول قاعدة تتعلمها حتى آخر اختبار تحلّه.
        </p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div><div class="kpi-num">${unlockedCount} / ${totalBranches}</div><div class="kpi-lbl">الفروع المفعلة</div></div>
          <div class="kpi-icon-box">📚</div>
        </div>
        <div class="kpi-card teal-kpi">
          <div><div class="kpi-num">${allLectures.length}</div><div class="kpi-lbl">إجمالي المحاضرات</div></div>
          <div class="kpi-icon-box">🎥</div>
        </div>
        <div class="kpi-card gold-kpi">
          <div><div class="kpi-num">${allExams.length}</div><div class="kpi-lbl">الواجبات والامتحانات</div></div>
          <div class="kpi-icon-box">📝</div>
        </div>
        <div class="kpi-card teal-kpi">
          <div><div class="kpi-num">${mySubmissions.length}</div><div class="kpi-lbl">الاختبارات المحلولة</div></div>
          <div class="kpi-icon-box">✓</div>
        </div>
      </div>

      <div class="progress-layout student-progress-panel">
        <div class="student-progress-ring" style="--student-progress:${progressPct}%;">
          <div style="text-align:center;">
            <strong>${progressPct}%</strong>
            <div class="muted" style="font-size:0.78rem;">إنجاز الفروع</div>
          </div>
        </div>

        <div class="card" style="margin-bottom:0;">
          <h3 class="student-thuluth-title" style="margin-bottom:8px;">ملخص رحلتك التعليمية</h3>
          <p class="muted" style="font-size:0.88rem; margin-bottom:12px;">
            الصف: <strong>${esc(student.grade)}</strong> • الشعبة: <strong>${esc(student.track)}</strong> • رقم الهاتف: <strong>${esc(student.phone)}</strong> • ولي الأمر: <strong>${esc(student.parent_phone || "-")}</strong>
          </p>
          <div style="margin-bottom:12px;">
            ${isCenterStudent ? `<span class="pill pill-ok">طالب سنتر — كود: ${esc(student.center_code || "-")}</span>` : (
              (student.branches || []).length
                ? (student.branches || []).map(b => `<span class="pill pill-ok" style="margin-left:4px;">${esc(b)}</span>`).join("")
                : `<span class="pill pill-warn">طالب منصة • لم يتم تفعيل أي فرع بعد</span>`
            )}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a class="btn btn-teal btn-sm" href="/student?section=codes">تفعيل / طلب كود (${COURSE_PRICE_EGP} ج)</a>
            <a class="btn btn-blue btn-sm" href="/student?section=forum&forum_branch=${encodeURIComponent(forumBranchParam)}">منتدى الفروع</a>
            <a class="btn btn-out btn-sm" href="/student?section=results">عرض نتائجي</a>
          </div>
        </div>
      </div>

    `;
  } else if (section === "courses") {
    mainContentHtml = `
      <div class="card">
        <h2 class="student-thuluth-title" style="font-weight:900; margin-bottom:8px;">كورسات اللغة العربية</h2>
        <p class="muted" style="margin-bottom:14px;">اختر الكورس أو الفرع الذي تريد متابعته.</p>
        <div class="course-grid">${branchCardsHtml}</div>
      </div>
    `;
  } else if (section === "branch") {
    mainContentHtml = branchDetailHtml;
  } else if (section === "forum") {
    if (!forumBranchParam) {
      mainContentHtml = `
        <div class="card">
          <div class="forum-board-hero">
            <div class="forum-board-icon" aria-hidden="true">💬</div>
            <div class="forum-board-copy">
              <span class="forum-board-eyebrow">مجتمع الطلاب</span>
              <h2 class="forum-board-title">منتدى فروع اللغة العربية</h2>
            </div>
          </div>
          <div class="msg-err" style="margin-bottom:12px;">منتدى الفروع مغلق حتى تفعيل فرع واحد على الأقل.</div>
          <a class="btn btn-teal" href="/student?section=codes">ادخل كود التفعيل وافتح المنتدى</a>
        </div>
      `;
    } else {
    mainContentHtml = `
      <section class="forum-board-hero" aria-labelledby="studentForumTitle">
        <div class="forum-board-icon" aria-hidden="true">💬</div>
        <div class="forum-board-copy">
          <span class="forum-board-eyebrow">مجتمع الطلاب • مساحة للسؤال والمشاركة</span>
          <h2 class="forum-board-title" id="studentForumTitle">منتدى اللغة العربية</h2>
          <p class="forum-board-description">شارك سؤالك، تابع إجابة المشرف، واستفد من نقاشات زملائك.</p>
        </div>
        <span class="forum-board-branch">فرع ${esc(forumBranchParam)}</span>
      </section>

        <nav class="forum-branch-tabs" aria-label="اختيار فرع المنتدى">
          ${subscribedBranches.map(br => `
            <a class="btn ${br === forumBranchParam ? "btn-blue" : "btn-out"} btn-sm" href="/student?section=forum&forum_branch=${encodeURIComponent(br)}">منتدى ${esc(br)}</a>
          `).join("")}
        </nav>

      <section class="card forum-compose-card">
        <div class="forum-compose-heading">
          <span class="forum-compose-heading-icon" aria-hidden="true">✍️</span>
          <div>
            <h3 style="font-weight:900;">ابدأ مشاركة جديدة</h3>
            <p class="muted" style="font-size:.82rem;">اكتب بوضوح، وسيرد المشرف على مشاركتك هنا.</p>
          </div>
        </div>
        <form method="post" action="/student/forum-post" id="studentForumForm">
          <input type="hidden" name="branch" value="${esc(forumBranchParam)}" />
          <input type="hidden" name="image_url" id="forumImageData" />
          <div class="field">
            <label for="forumMessage">مشاركتك أو سؤالك في منتدى ${esc(forumBranchParam)}</label>
            <textarea id="forumMessage" name="message" maxlength="4000" placeholder="اكتب ما تريد مشاركته في منتدى ${esc(forumBranchParam)}..."></textarea>
            <div class="forum-compose-tools">
              <span class="forum-compose-count" id="forumMessageCount">0 / 4000 حرف</span>
              <span class="muted" style="font-size:.76rem;">يمكنك النشر بنص أو بصورة.</span>
            </div>
          </div>
          <div class="field">
            <label>إرفاق صورة (اختياري)</label>
            <input type="file" id="forumImageFile" accept="image/jpeg,image/png,image/webp,image/gif" />
            <small class="muted">حتى 4 ميجابايت للصورة، وبحد أقصى 3 صور و20 مشاركة كل 20 ساعة.</small>
            <img id="forumImagePreview" class="ticket-img-thumb" style="display:none;" alt="معاينة صورة المنتدى" />
            <button type="button" class="btn btn-out btn-sm" id="forumImageRemove" style="display:none; margin-top:7px;">إزالة الصورة</button>
          </div>
          <button type="submit" class="btn btn-blue" id="forumSubmitButton">نشر المشاركة</button>
        </form>
      </section>

      <section class="card forum-feed-card" aria-labelledby="forumFeedTitle">
        <div class="forum-feed-heading">
          <div>
            <h3 id="forumFeedTitle" style="font-weight:900;">مشاركات فرع ${esc(forumBranchParam)}</h3>
            <p class="muted" style="font-size:.82rem; margin-top:3px;">الأسئلة والردود بين الطلاب والمشرفين.</p>
          </div>
          <span class="forum-post-count">${forumBranchPosts.length} مشاركة</span>
        </div>
        <div class="forum-feed-tools">
          <input type="search" id="forumSearchInput" placeholder="ابحث في الأسئلة والردود..." aria-label="البحث في مشاركات المنتدى" />
          <select id="forumReplyFilter" aria-label="تصفية حسب الرد"><option value="all">كل المشاركات</option><option value="pending">بانتظار الرد</option><option value="replied">تم الرد</option></select>
        </div>
        <div class="forum-post-list">${forumPostsHtml}</div>
        <div class="card exam-empty-filter" id="forumEmptyFilter" role="status">لا توجد مشاركات تطابق البحث أو التصفية.</div>
      </section>

      <script>
        (function () {
          const fInput = document.getElementById("forumImageFile");
          const hInput = document.getElementById("forumImageData");
          const prev = document.getElementById("forumImagePreview");
          const removeImage = document.getElementById("forumImageRemove");
          const message = document.getElementById("forumMessage");
          const count = document.getElementById("forumMessageCount");
          const forumForm = document.getElementById("studentForumForm");
          function clearImage() {
            if (fInput) fInput.value = "";
            if (hInput) hInput.value = "";
            if (prev) { prev.src = ""; prev.style.display = "none"; }
            if (removeImage) removeImage.style.display = "none";
          }
          function updateMessageCount() {
            if (!message || !count) return;
            count.textContent = message.value.length + " / 4000 حرف";
            count.classList.toggle("near-limit", message.value.length >= 3600);
          }
          message?.addEventListener("input", updateMessageCount);
          updateMessageCount();
          removeImage?.addEventListener("click", clearImage);
          fInput?.addEventListener("change", function () {
            const file = fInput.files && fInput.files[0];
            if (!file) {
              clearImage();
              return;
            }
            if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type.toLowerCase()) || file.size > ${MAX_IMAGE_BYTES}) {
              alert("اختر صورة بصيغة JPG أو PNG أو WEBP أو GIF لا يتجاوز حجمها 4 ميجابايت.");
              clearImage();
              return;
            }
            const r = new FileReader();
            r.onload = function () {
              const s = String(r.result || "");
              if (hInput) hInput.value = s;
              if (prev) { prev.src = s; prev.style.display = "block"; }
              if (removeImage) removeImage.style.display = "inline-flex";
            };
            r.readAsDataURL(file);
          });
          forumForm?.addEventListener("submit", function (event) {
            if (!String(message?.value || "").trim() && !String(hInput?.value || "").trim()) {
              event.preventDefault();
              alert("اكتب مشاركة أو أرفق صورة قبل النشر.");
              message?.focus();
            }
          });
          const search = document.getElementById("forumSearchInput");
          const replyFilter = document.getElementById("forumReplyFilter");
          const posts = Array.from(document.querySelectorAll(".student-forum-post"));
          const empty = document.getElementById("forumEmptyFilter");
          function filterForumPosts() {
            const query = String(search?.value || "").trim().toLocaleLowerCase();
            const status = replyFilter?.value || "all";
            let visible = 0;
            posts.forEach(function (post) {
              const isReplied = post.dataset.forumReplied === "true";
              const matches = (!query || post.textContent.toLocaleLowerCase().includes(query)) &&
                (status === "all" || (status === "replied" ? isReplied : !isReplied));
              post.hidden = !matches;
              if (matches) visible++;
            });
            if (empty) empty.style.display = posts.length && visible === 0 ? "block" : "none";
          }
          search?.addEventListener("input", filterForumPosts);
          replyFilter?.addEventListener("change", filterForumPosts);
        })();
      </script>
    `;
    }
  } else if (section === "codes") {
    mainContentHtml = `
      <div class="card">
        <h2 style="font-weight:900; margin-bottom:8px;">تفعيل الفروع بالأكواد</h2>
        <p class="muted" style="font-size:0.88rem; margin-bottom:14px;">لو معاك كود تفعيل جاهز أدخله هنا ليُفعّل الفرع فوراً (يُستخدم مرة واحدة).</p>
        <form method="post" action="/student/redeem-code" class="grid2">
          <div class="field"><label>كود التفعيل *</label><input name="code" type="text" required placeholder="مثال: BR-XXXXXX" /></div>
          <div class="field" style="display:flex; align-items:flex-end;"><button type="submit" class="btn btn-teal" style="width:100%;">تفعيل الكود</button></div>
        </form>
        <div style="margin-top:12px;">
          <strong>الفروع المفعلة حالياً:</strong>
          ${isCenterStudent ? `<span class="pill pill-ok">حساب سنتر (كود: ${esc(student.center_code || "-")})</span>` : (
            (student.branches || []).length ? (student.branches || []).map(b => `<span class="pill pill-ok">${esc(b)}</span>`).join(" ") : `<span class="muted">لا يوجد</span>`
          )}
        </div>
      </div>

      <div class="card">
        <h2 style="font-weight:900; margin-bottom:6px;">طلب كود لتفعيل محاضرة أو فرع عبر واتساب</h2>
        <p class="muted" style="font-size:0.88rem; margin-bottom:14px;">
          سعر الكورس <strong>${COURSE_PRICE_EGP} ج</strong>. عند الضغط على طلب الكود سترسل المنصة تلقائياً اسمك ورقمك ونوعك (طالب سنتر أم منصة) وكودك إن كنت طالب سنتر.
        </p>

        <form id="waCodeRequestForm">
          <div class="grid2">
            <div class="field">
              <label>اختر الفرع *</label>
              <select id="reqBranchSelect">
                ${BRANCHES.map(b => `<option value="فرع ${esc(b)}">فرع ${esc(b)} (${COURSE_PRICE_EGP} ج)</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label>أو اختر محاضرة محددة (اختياري)</label>
              <select id="reqLectureSelect">
                <option value="">— كل محاضرات الفرع المختار —</option>
                ${lectureSelectOptions}
              </select>
            </div>
          </div>

          <div class="field">
            <label>كود الخصم (اختياري — يُستخدم لمرة واحدة)</label>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <input type="text" id="reqDiscountInput" placeholder="اكتب كود الخصم إن وُجد (اختياري)" style="flex:1; min-width:200px;" />
              <button type="button" class="btn btn-out btn-sm" id="applyDiscountBtn">تطبيق الخصم</button>
            </div>
            <div id="discountStatusMsg" style="font-size:0.84rem; font-weight:800; margin-top:6px;"></div>
          </div>

          <div class="price-summary-box">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <span>سعر الكورس الأساسي:</span>
              <strong>${COURSE_PRICE_EGP} ج</strong>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <span>قيمة الخصم:</span>
              <strong id="summaryDiscountAmt" style="color:var(--accent);">0 ج</strong>
            </div>
            <div style="display:flex; justify-content:space-between; border-top:1px solid var(--bdr); padding-top:8px; font-size:1.05rem;">
              <span>المطلوب دفعه:</span>
              <strong id="summaryFinalPrice" style="color:var(--accent-2);">${COURSE_PRICE_EGP} ج</strong>
            </div>
          </div>

          <button type="submit" class="btn btn-blue" style="width:100%;">طلب الكود والدفع على واتساب (${esc(settings.admin_whatsapp || "01066329782")})</button>
        </form>
      </div>

      <script>
        (function () {
          const basePrice = ${COURSE_PRICE_EGP};
          const waPhone = ${safeJsonForScript(waTargetDigits)};
          const stName = ${safeJsonForScript(String(student.full_name || ""))};
          const stPhone = ${safeJsonForScript(String(student.phone || ""))};
          const stGrade = ${safeJsonForScript(String(student.grade || ""))};
          const isCenterSt = ${isCenterStudent ? "true" : "false"};
          const stCenterCode = ${safeJsonForScript(String(student.center_code || ""))};
          const availableDiscounts = ${safeJsonForScript(discountLookupPayload)};

          const branchEl = document.getElementById("reqBranchSelect");
          const lecEl = document.getElementById("reqLectureSelect");
          const discInput = document.getElementById("reqDiscountInput");
          const applyBtn = document.getElementById("applyDiscountBtn");
          const statusMsg = document.getElementById("discountStatusMsg");
          const discAmtEl = document.getElementById("summaryDiscountAmt");
          const finalPriceEl = document.getElementById("summaryFinalPrice");
          const formEl = document.getElementById("waCodeRequestForm");

          let appliedCode = "";
          let appliedDiscount = 0;

          function checkDiscount() {
            const raw = (discInput?.value || "").trim().toUpperCase();
            if (!raw) {
              appliedCode = "";
              appliedDiscount = 0;
              discAmtEl.textContent = "0 ج";
              finalPriceEl.textContent = basePrice + " ج";
              statusMsg.textContent = "";
              return;
            }
            const found = availableDiscounts.find(d => d.code === raw);
            if (!found) {
              appliedCode = "";
              appliedDiscount = 0;
              discAmtEl.textContent = "0 ج";
              finalPriceEl.textContent = basePrice + " ج";
              statusMsg.style.color = "var(--err)";
              statusMsg.textContent = "كود الخصم غير صحيح أو تم استخدامه من قبل.";
              return;
            }
            appliedCode = found.code;
            appliedDiscount = Math.min(basePrice, Math.max(0, Number(found.amount || 0)));
            const finalP = Math.max(0, basePrice - appliedDiscount);
            discAmtEl.textContent = appliedDiscount + " ج";
            finalPriceEl.textContent = finalP + " ج";
            statusMsg.style.color = "var(--accent)";
            statusMsg.textContent = "تم تطبيق كود الخصم (" + appliedCode + ") بقيمة " + appliedDiscount + " ج.";
          }

          applyBtn?.addEventListener("click", checkDiscount);
          discInput?.addEventListener("change", checkDiscount);

          formEl?.addEventListener("submit", async function (e) {
            e.preventDefault();
            checkDiscount();
            const chosenItem = lecEl?.value ? lecEl.value : (branchEl?.value || "");
            const finalP = Math.max(0, basePrice - appliedDiscount);

            if (appliedCode) {
              try {
                await fetch("/student/consume-discount", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ code: appliedCode })
                });
              } catch {}
            }

            const lines = [
              "السلام عليكم، أريد الدفع وطلب تفعيل في منصة ${PLATFORM_NAME}",
              "اسم الطالب: " + stName,
              "رقم الهاتف: " + stPhone,
              "نوع الطالب: " + (isCenterSt ? "طالب سنتر" : "طالب منصة"),
              isCenterSt ? ("كود طالب السنتر: " + (stCenterCode || "-")) : "",
              "الصف: " + stGrade,
              "المطلوب: " + chosenItem,
              "سعر الكورس: " + basePrice + " ج",
              appliedCode ? ("كود الخصم: " + appliedCode + " (خصم " + appliedDiscount + " ج)") : "كود الخصم: بدون",
              "المبلغ المطلوب دفعه: " + finalP + " ج"
            ].filter(Boolean);

            const waUrl = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent(lines.join("\\n"));
            window.open(waUrl, "_blank", "noopener");
          });
        })();
      </script>
    `;
  } else if (section === "exams") {
    const submittedCount = allExams.filter(ex => mySubmissions.some(sub => String(sub.exam_id) === String(ex.id))).length;
    const draftCount = allExams.filter(ex =>
      !mySubmissions.some(sub => String(sub.exam_id) === String(ex.id)) &&
      myDrafts.some(draft => String(draft.exam_id) === String(ex.id))
    ).length;
    const pendingCount = Math.max(0, allExams.length - submittedCount - draftCount);
    mainContentHtml = `
      <section class="exam-hub-hero" aria-labelledby="studentExamsTitle">
        <span class="forum-board-eyebrow">مساحتك التعليمية • خطوة بخطوة</span>
        <h2 id="studentExamsTitle">الواجبات والامتحانات</h2>
        <p>اختَر اختبارك، تنقّل بين الأسئلة بسهولة، واحفظ تقدمك كمسودة أو سلّم إجاباتك لمراجعة نتيجتك.</p>
        <div class="exam-hub-metrics" aria-label="ملخص الاختبارات">
          <div class="exam-hub-metric"><strong>${allExams.length}</strong><span>إجمالي الاختبارات</span></div>
          <div class="exam-hub-metric"><strong>${pendingCount}</strong><span>بانتظار الحل</span></div>
          <div class="exam-hub-metric"><strong>${submittedCount}</strong><span>تم تسليمها</span></div>
        </div>
      </section>
      <div class="exam-filterbar" aria-label="البحث والتصفية في الامتحانات">
        <div class="field"><label for="examSearchInput">ابحث عن اختبار</label><input id="examSearchInput" type="search" placeholder="اكتب اسم الامتحان أو الفرع..." /></div>
        <div class="field"><label for="examStatusFilter">حالة الاختبار</label>
          <select id="examStatusFilter">
            <option value="all">كل الاختبارات (${allExams.length})</option>
            <option value="pending">بانتظار الحل (${pendingCount})</option>
            <option value="draft">مسوداتي (${draftCount})</option>
            <option value="done">تم التسليم (${submittedCount})</option>
          </select>
        </div>
      </div>
      <div class="student-exam-grid" id="studentExamGrid">
        ${examsListHtml}
      </div>
      <div class="card exam-empty-filter" id="examEmptyFilter" role="status">لا توجد اختبارات تطابق البحث أو التصفية.</div>
      <script>
        (function () {
          const search = document.getElementById("examSearchInput");
          const filter = document.getElementById("examStatusFilter");
          const cards = Array.from(document.querySelectorAll("#studentExamGrid .student-exam-card"));
          const empty = document.getElementById("examEmptyFilter");
          function applyFilters() {
            const query = String(search?.value || "").trim().toLocaleLowerCase();
            const status = filter?.value || "all";
            let visible = 0;
            cards.forEach(function (card) {
              const matches = (!query || card.textContent.toLocaleLowerCase().includes(query)) &&
                (status === "all" || card.dataset.examStatus === status);
              card.hidden = !matches;
              if (matches) visible++;
            });
            if (empty) empty.style.display = cards.length && visible === 0 ? "block" : "none";
          }
          search?.addEventListener("input", applyFilters);
          filter?.addEventListener("change", applyFilters);
        })();
      </script>
    `;
  } else if (section === "solve-exam") {
    mainContentHtml = solveExamHtml;
  } else if (section === "results") {
    const recitationResultsHtml = myRecitationResults.map(result => `
      <div class="row">
        <div>
          <span class="forum-sender-tag forum-team-tag">${result.result_type === "comprehensive" ? "امتحان شامل" : result.result_type === "exam" ? "امتحان" : "درجة الحصة"}</span>
          <strong>${esc(result.assessment_title || result.lecture_title || "الحصة")}</strong>
          <div class="muted" style="font-size:.82rem;">${esc(result.student_grade || student.grade || "")} • ${esc((result.updated_at || "").slice(0, 10))}</div>
        </div>
        <strong class="pill pill-ok" style="font-size:1.05rem;">${esc(result.score ?? "")}${result.total ? ` / ${esc(result.total)}` : ""}</strong>
      </div>
    `).join("") || `<p class="muted">لا توجد درجات تسميع مسجلة لحسابك حتى الآن.</p>`;
    mainContentHtml = `
      <div style="margin-bottom:12px;">
        <h2 style="font-weight:900;">نتائجي</h2>
        <p class="muted" style="font-size:0.88rem;">تابع نتائج امتحاناتك وتسميع كل حصة من هنا.</p>
      </div>
      <div class="card"><h3 style="font-weight:900;margin-bottom:8px;">درجات الحصص والامتحانات</h3>${recitationResultsHtml}</div>
      ${resultsHtml}
    `;
  } else if (section === "account") {
    mainContentHtml = `
      <div class="card">
        <h2 style="font-weight:900; margin-bottom:12px;">بيانات الحساب</h2>
        <div class="row"><span>الاسم الرباعي</span><strong>${esc(student.full_name)}</strong></div>
        <div class="row"><span>رقم هاتف الطالب</span><strong>${esc(student.phone)}</strong></div>
        <div class="row"><span>نوع الحساب</span><strong>${isCenterStudent ? `طالب سنتر (كود: ${esc(student.center_code || "-")})` : "طالب منصة"}</strong></div>
        <div class="row"><span>رقم هاتف ولي الأمر</span><strong>${esc(student.parent_phone || "-")}</strong></div>
        <div class="row"><span>الصف الدراسي</span><strong>${esc(student.grade)}</strong></div>
        <div class="row"><span>الشعبة</span><strong>${esc(student.track)}</strong></div>
        <div class="row"><span>${student.is_center_student ? "اسم السنتر" : "المحافظة"}</span><strong>${esc(student.is_center_student ? (student.center_name || "-") : (student.governorate || "-"))}</strong></div>
      </div>
    `;
  }

  return `
  <div class="dash-shell" id="dashShell">
    <div>
      ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
      ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}
      ${mainContentHtml}
    </div>
    <aside class="right-drawer">
      <div class="drawer-top">
        <span class="drawer-title" style="font-weight:900; font-size:0.92rem;">قائمة الطالب</span>
        <button type="button" class="collapse-btn" id="collapseDrawerBtn">⇄</button>
      </div>
      <a class="nav-item-link ${section === "dashboard" ? "active" : ""}" href="/student?section=dashboard"><span>🏠</span><span class="nav-label">الرئيسية</span></a>
      <a class="nav-item-link ${section === "courses" ? "active" : ""}" href="/student?section=courses"><span>📚</span><span class="nav-label">الكورسات</span></a>
      <a class="nav-item-link ${section === "forum" ? "active" : ""}" href="/student?section=forum&forum_branch=${encodeURIComponent(forumBranchParam)}"><span>💬</span><span class="nav-label">المنتدى</span></a>
      <a class="nav-item-link ${section === "codes" ? "active" : ""}" href="/student?section=codes"><span>🔑</span><span class="nav-label">تفعيل وطلب كود</span></a>
      <a class="nav-item-link ${(section === "exams" || section === "solve-exam") ? "active" : ""}" href="/student?section=exams"><span>📝</span><span class="nav-label">الواجبات والامتحانات</span></a>
      <a class="nav-item-link ${section === "results" ? "active" : ""}" href="/student?section=results"><span>📊</span><span class="nav-label">نتائجي</span></a>
      <a class="nav-item-link ${section === "account" ? "active" : ""}" href="/student?section=account"><span>👤</span><span class="nav-label">حسابي</span></a>
      <a class="nav-item-link" href="/logout" style="color:var(--err);"><span>🚪</span><span class="nav-label">تسجيل الخروج</span></a>
    </aside>
  </div>
  <script>
    document.getElementById("collapseDrawerBtn")?.addEventListener("click", function () {
      document.getElementById("dashShell")?.classList.toggle("collapsed");
    });
  </script>`;
}

function renderTeamStandalonePage(teamSession, forumPosts, lectures, exams, students, supportThreads, codes, recitationResults, teamSection, error, notice) {
  if (!teamSession) {
    return `
    <div class="card" style="max-width:520px; margin:28px auto;">
      <span class="pill pill-ok">بوابة تيم الأدمن • المنتدى والغياب</span>
      <h2 style="font-weight:900; margin-top:8px; margin-bottom:6px;">دخول تيم الأدمن</h2>
      <p class="muted" style="font-size:0.86rem; margin-bottom:14px;">أدخل اسمك ورقم هاتفك والكود المخصص لك للدخول إلى المنتدى وتسجيل الغياب (جلسة واحدة على جهاز واحد).</p>
      ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
      ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}
      <form method="post" action="/team/login" autocomplete="off">
        <div class="field"><label>اسم عضو التيم *</label><input name="team_name" type="text" required autocomplete="off" placeholder="اكتب اسمك كما أضافه الأدمن" /></div>
        <div class="field"><label>رقم الهاتف *</label><input name="team_phone" type="tel" required autocomplete="off" placeholder="01xxxxxxxxx" /></div>
        <div class="field"><label>الكود الخاص بك *</label><input name="team_code" type="text" required autocomplete="off" placeholder="أدخل الكود المخصص لك" /></div>
        <button type="submit" class="btn btn-blue" style="width:100%;">دخول تيم الأدمن</button>
      </form>
    </div>`;
  }

  const teamNavigation = [
    ...(teamSession.can_forum ? [{ key: "forum", label: "المنتدى", icon: "forum", href: "/team?section=forum" }] : []),
    ...(teamSession.can_support ? [{ key: "support", label: "الدعم الفني", icon: "support", href: "/team?section=support" }] : []),
    ...(teamSession.can_attendance ? [{ key: "absence", label: "الغياب", icon: "absence", href: "/team?section=absence" }] : []),
    ...(teamSession.can_manage_results ? [{ key: "results", label: "التسميع والنتائج", icon: "ranking", href: "/team?section=results" }] : []),
    ...(teamSession.can_edit_students || teamSession.can_reset_student_passwords ? [{ key: "student_edit", label: teamSession.can_edit_students ? "بيانات الطلاب" : "إعادة تعيين كلمات المرور", icon: "edit", href: "/team?section=student_edit" }] : []),
    ...(teamSession.can_generate_codes ? [{ key: "codes", label: "الأكواد", icon: "codes", href: "/team?section=codes" }] : [])
  ];
  if (!teamNavigation.length) {
    return `<div class="card" style="max-width:620px;margin:28px auto;"><h2 style="font-weight:900;">لا توجد صلاحيات مفعّلة</h2><p class="muted" style="margin-top:8px;">اطلب من الأدمن تفعيل الصلاحيات المطلوبة لحسابك.</p><a class="btn btn-red" href="/logout" style="margin-top:14px;">تسجيل الخروج</a></div>`;
  }
  const activeTab = teamNavigation.some(item => item.key === teamSection)
    ? teamSection
    : teamNavigation[0].key;
  const currentTeamSection = {
    forum: { title: "رسائل المنتدى", description: "تابع أسئلة الطلاب ومشاركاتهم، وأرسل الردود من مكان واحد." },
    support: { title: "الدعم الفني", description: "تابع محادثات الدعم والرسائل التي تنتظر رد فريقك." },
    absence: { title: "متابعة الحضور", description: "سجّل حضور طلاب السنتر وتابع المحاضرات المرتبطة." },
    results: { title: "التسميع والنتائج", description: "سجّل درجات الطلاب من 20 للحصص والامتحانات والامتحان الشامل." },
    student_edit: { title: "بيانات الطلاب", description: "حدّث بيانات الطلاب أو أعد تعيين كلمة مرور حسب الصلاحيات الممنوحة لك." },
    codes: { title: "أكواد الطلبة", description: "أنشئ الأكواد المسموح بها وتابع حالتها من لوحة التيم." }
  }[activeTab];
  const actorLabel = `${teamSession.team_name} (${teamSession.team_phone})`;
  const sortedPosts = (forumPosts || []).slice().sort((a, b) =>
    String(b.created_at || "").localeCompare(String(a.created_at || ""))
  );
  const allLectures = sortLectures(lectures || []);
  const allExams = exams || [];
  const centerStudents = (students || []).filter(s => Boolean(s.is_center_student || s.center_code));
  const unansweredForumCount = sortedPosts.filter(post =>
    !String(post.reply || "").trim() && !post.reply_image_url && !post.reply_audio_url
  ).length;
  const unansweredSupportCount = (supportThreads || []).filter(thread => {
    const messages = Array.isArray(thread.messages) ? thread.messages : [];
    return messages.length && messages[messages.length - 1].sender === "user";
  }).length;
  const teamCodesHtml = (codes || []).slice().reverse().map(code => `
    <div class="row">
      <div>
        <strong class="copyable-code-val">${esc(code.code || "")}</strong>
        <span class="pill pill-ok">${esc(code.type === "center" ? "كود سنتر" : `كود فرع: ${code.branch || ""}`)}</span>
        <span class="pill ${code.used ? "pill-warn" : "pill-ok"}">${code.used ? `مستخدم (${esc(code.used_by || "")})` : "متاح"}</span>
      </div>
      <span class="muted" style="font-size:0.8rem;">أنشأه: ${esc(code.created_by || "الأدمن")}</span>
    </div>
  `).join("") || `<p class="muted">لا توجد أكواد منشأة حالياً.</p>`;

  const lecturesPayload = allLectures.map(l => ({
    id: String(l.id || ""),
    title: String(l.title || ""),
    branch: String(l.branch || ""),
    grade: String(l.grade || ""),
    requires_attendance: Boolean(l.requires_attendance),
    attended_codes: Array.isArray(l.attended_codes) ? l.attended_codes : []
  }));

  const centerStudentsPayload = centerStudents.map(st => ({
    full_name: String(st.full_name || ""),
    phone: String(st.phone || ""),
    grade: String(st.grade || ""),
    center_code: String(st.center_code || "").trim().toUpperCase(),
    unlocked_lectures: Array.isArray(st.unlocked_lectures) ? st.unlocked_lectures.map(String) : [],
    locked_lectures: Array.isArray(st.locked_lectures) ? st.locked_lectures.map(String) : []
  }));

  const postsHtml = sortedPosts.map(p => `
    <div class="row forum-post-card" style="display:block;">
      <div class="forum-post-head">
        <div>
          <span class="forum-sender-tag forum-student-tag">رسالة طالب</span>
          <span class="pill pill-ok">${esc(p.branch || "فرع")}</span>
          <strong style="margin-right:6px;">الطالب: ${esc(p.student_name || "")}</strong>
          <span class="pill pill-warn">هاتف: ${esc(p.student_phone || "-")}</span>
          <span class="pill pill-warn">الصف: ${esc(p.student_grade || "-")}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="muted" style="font-size:0.78rem;">${esc((p.created_at || "").slice(0, 16).replace("T", " "))}</span>
          <form method="post" action="/team/delete-forum" style="margin:0;">
            <input type="hidden" name="post_id" value="${esc(p.id)}" />
            <button type="submit" class="btn btn-red btn-sm">حذف الرسالة</button>
          </form>
        </div>
      </div>
      <p class="forum-question-text" style="margin:8px 0; font-size:0.92rem; font-weight:700;">${esc(p.message || "")}</p>
      ${p.image_url ? `<img class="ticket-img-thumb" src="${esc(p.image_url)}" alt="صورة المنتدى" onerror="this.style.display='none';" />` : ""}
      ${p.reply || p.reply_image_url || p.reply_audio_url ? `
        <div class="team-last-reply forum-reply-panel">
          <strong class="forum-sender-tag forum-team-tag">رد التيم • ${esc(p.replied_by || "فريق الدعم")}</strong>
          ${p.reply ? `<div class="forum-admin-reply" style="margin-top:5px;">${esc(p.reply)}</div>` : ""}
          ${p.reply_image_url ? `<img class="ticket-img-thumb" src="${esc(p.reply_image_url)}" alt="الصورة المرسلة في الرد" />` : ""}
          ${p.reply_audio_url ? `<audio controls controlsList="nodownload" preload="none" src="${esc(p.reply_audio_url)}" style="display:block;width:min(100%,520px);margin-top:8px;"></audio>` : ""}
        </div>
      ` : ""}
      <form method="post" action="/team/reply-forum" class="forum-reply-form" data-has-audio="${Boolean(p.reply_audio_url)}" data-has-image="${Boolean(p.reply_image_url)}" style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
        <input type="hidden" name="post_id" value="${esc(p.id)}" />
        <input type="hidden" name="reply_image_url" />
        <input type="hidden" name="reply_audio_url" />
        <input type="hidden" name="remove_reply_image" value="" />
        <input type="hidden" name="remove_reply_audio" value="" />
        <input type="text" name="reply" value="${esc(p.reply || "")}" placeholder="اكتب ردك في المنتدى باسم ${esc(actorLabel)}..." style="flex:1; min-width:220px;" />
        <input type="file" class="forum-reply-image-file" accept="image/*" aria-label="إرفاق صورة" />
        <button type="button" class="btn btn-out btn-sm forum-reply-record">🎙️ ابدأ التسجيل</button>
        <input type="file" class="forum-reply-audio-file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.webm,.mpeg,.mp4" aria-label="إرفاق ملف صوتي" />
        <button type="submit" class="btn btn-blue btn-sm">رد</button>
      </form>
    </div>
  `).join("") || `<p class="muted">لا توجد رسائل في المنتدى حالياً.</p>`;

  const studentEditHtml = teamSession.can_edit_students || teamSession.can_reset_student_passwords ? `
    <h3 style="font-weight:900; margin-bottom:10px;">إدارة حسابات الطلاب</h3>
    ${teamSession.can_reset_student_passwords ? `<p class="muted" style="font-size:.84rem;margin-bottom:12px;">يمكنك تعيين كلمة مرور جديدة فقط. كلمات المرور الحالية لا تظهر لأي عضو تيم.</p>` : ""}
    ${(students || []).map(st => `
      <div class="row">
        <strong>${esc(st.full_name || "طالب")} • ${esc(st.phone || "")}</strong>
        ${teamSession.can_edit_students ? `
          <form method="post" action="/team/update-student" class="grid3" style="margin-top:10px;">
            <input type="hidden" name="phone" value="${esc(st.phone)}" />
            <div class="field"><label>اسم الطالب</label><input name="full_name" value="${esc(st.full_name || "")}" required /></div>
            <div class="field"><label>الصف</label><input name="grade" value="${esc(st.grade || "")}" required /></div>
            <div class="field"><label>الشعبة</label><input name="track" value="${esc(st.track || "")}" required /></div>
            <div class="field"><label>هاتف ولي الأمر</label><input name="parent_phone" value="${esc(st.parent_phone || "")}" /></div>
            <div class="field"><label>المحافظة</label><input name="governorate" value="${esc(st.governorate || "")}" /></div>
            <div style="display:flex; align-items:end;"><button type="submit" class="btn btn-teal btn-sm">حفظ بيانات الطالب</button></div>
          </form>
        ` : ""}
        ${teamSession.can_reset_student_passwords ? `
          <form method="post" action="/team/reset-student-password" class="grid3" style="margin-top:10px;" onsubmit="return confirm('سيتم تعيين كلمة مرور جديدة وإنهاء جلسة الطالب الحالية. هل تريد المتابعة؟')">
            <input type="hidden" name="phone" value="${esc(st.phone)}" />
            <div class="field"><label>كلمة المرور الجديدة (8 أحرف على الأقل)</label><input name="new_password" type="password" minlength="8" maxlength="128" autocomplete="new-password" required /></div>
            <div class="field"><label>تأكيد كلمة المرور الجديدة</label><input name="confirm_password" type="password" minlength="8" maxlength="128" autocomplete="new-password" required /></div>
            <div style="display:flex; align-items:end;"><button type="submit" class="btn btn-blue btn-sm">تعيين كلمة مرور جديدة</button></div>
          </form>
        ` : ""}
      </div>
    `).join("") || `<p class="muted">لا يوجد طلاب مسجلون.</p>`}
  ` : "";

  const supportTabHtml = (supportThreads || []).slice()
    .sort((a, b) => String(b.updated_at || "").localeCompare(String(a.updated_at || "")))
    .map(thread => {
      const threadMessages = Array.isArray(thread.messages) ? thread.messages : [];
      const messagesHtml = threadMessages.map(message => `
        <div class="${message.sender === "admin" ? "chat-bubble-admin" : "chat-bubble-user"}" style="margin-top:6px;">
          <div style="font-size:0.74rem; opacity:0.82;">${message.sender === "admin" ? esc(message.sender_name || "تيم الدعم") : esc(thread.visitor_name || "طالب")}</div>
          ${message.text ? `<div>${esc(message.text)}</div>` : ""}
          ${message.image_url ? `<img class="chat-msg-img" src="${esc(message.image_url)}" alt="صورة مرفقة" />` : ""}
          ${message.audio_url ? `<audio controls preload="none" src="${esc(message.audio_url)}" style="display:block;width:min(100%,520px);margin-top:8px;"></audio>` : ""}
        </div>
      `).join("");
      return `
        <div class="card">
          <strong>${esc(thread.visitor_name || "طالب")}</strong>
          ${thread.student_phone ? `<span class="muted"> • ${esc(thread.student_phone)}</span>` : ""}
          <div style="margin:10px 0;">${messagesHtml || `<span class="muted">لا توجد رسائل بعد.</span>`}</div>
          <form method="post" action="/team/support-reply" class="forum-reply-form" style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="hidden" name="session_id" value="${esc(thread.id)}" />
            <input type="hidden" name="image_url" />
            <input type="hidden" name="audio_url" />
            <input type="text" name="reply_text" placeholder="اكتب رد الدعم الفني..." style="flex:1;min-width:220px;" />
            <input type="file" class="forum-reply-image-file" accept="image/*" aria-label="إرفاق صورة" />
            <button type="button" class="btn btn-out btn-sm forum-reply-record">🎙️ ابدأ التسجيل</button>
            <input type="file" class="forum-reply-audio-file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.webm,.mpeg,.mp4" aria-label="إرفاق ملف صوتي" />
            <button type="submit" class="btn btn-blue btn-sm">إرسال الرد</button>
          </form>
        </div>
      `;
    }).join("") || `<div class="card"><p class="muted">لا توجد محادثات دعم فني حتى الآن.</p></div>`;

  const absenceTabHtml = `
    <div class="card" style="margin-bottom:0;">
      <h3 style="font-weight:900; margin-bottom:6px;">الغياب — التحقق من الكود وتأكيد حضور طلاب السنتر</h3>
      <p class="muted" style="font-size:0.86rem; margin-bottom:14px;">
        اختر الصف الدراسي والمحاضرة، ثم اكتب الكود (مثال: MY123). سيظهر لك اسم الطالب صاحب الكود تلقائياً، وعند الضغط على <strong>تأكيد</strong> يتم فتح المحاضرة له وتظهر القائمة تحت الخانة مباشرة.
        أما طلاب السنتر الغائبون فتُغلق عنهم المحاضرة وتظهر لهم بسعر <strong>${ABSENCE_LESSON_PRICE_EGP} ج</strong> مع زر دفع عبر واتساب.
      </p>

      <div class="grid2">
        <div class="field">
          <label>1. اختر الصف الدراسي *</label>
          <select id="teamAbsenceGradeSelect">
            ${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label>2. اختر المحاضرة *</label>
          <select id="teamAbsenceLectureSelect"></select>
        </div>
      </div>

      <form method="post" action="/team/confirm-absence-code" id="teamConfirmAbsenceForm">
        <input type="hidden" name="grade" id="hiddenAbsenceGrade" />
        <input type="hidden" name="lecture_id" id="hiddenAbsenceLectureId" />

        <div class="field">
          <label>3. اكتب كود الطالب (MY وثلاثة أرقام) *</label>
          <input type="text" name="center_code" id="teamCodeInput" required autocomplete="off" placeholder="MY123" />
        </div>

        <div id="codeLookupResultBox" class="row" style="display:none; margin-bottom:14px;"></div>

        <button type="submit" class="btn btn-blue" id="confirmAbsenceBtn" style="width:100%;">تأكيد</button>
      </form>

      <div id="confirmedCodesBelowBox" style="margin-top:18px;"></div>
    </div>

    <div class="card" style="margin-top:16px; margin-bottom:0;">
      <h3 style="font-weight:900; margin-bottom:6px;">إلغاء محاضرة عن طالب سنتر</h3>
      <p class="muted" style="font-size:0.85rem; margin-bottom:12px;">اختر الطالب والصف والمحاضرة لإلغاء المحاضرة وقفلها عنه فوراً.</p>

      <form method="post" action="/team/revoke-student-lecture" class="grid3">
        <div class="field">
          <label>اختر الصف *</label>
          <select id="revokeGradeSelect">
            ${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label>اختر الطالب *</label>
          <select name="student_phone" id="revokeStudentSelect" required></select>
        </div>
        <div class="field">
          <label>اختر المحاضرة المراد إلغاؤها *</label>
          <select name="lecture_id" id="revokeLectureSelect" required></select>
        </div>
        <div style="grid-column:1/-1;">
          <button type="submit" class="btn btn-red">إلغاء المحاضرة عن الطالب</button>
        </div>
      </form>
    </div>

    <script>
      (function () {
        const lecturesData = ${safeJsonForScript(lecturesPayload)};
        const centerStudentsData = ${safeJsonForScript(centerStudentsPayload)};

        const gradeSel = document.getElementById("teamAbsenceGradeSelect");
        const lecSel = document.getElementById("teamAbsenceLectureSelect");
        const hiddenGrade = document.getElementById("hiddenAbsenceGrade");
        const hiddenLecId = document.getElementById("hiddenAbsenceLectureId");
        const codeInput = document.getElementById("teamCodeInput");
        const lookupBox = document.getElementById("codeLookupResultBox");
        const confirmedBelowBox = document.getElementById("confirmedCodesBelowBox");
        const formEl = document.getElementById("teamConfirmAbsenceForm");

        const revGradeSel = document.getElementById("revokeGradeSelect");
        const revStudentSel = document.getElementById("revokeStudentSelect");
        const revLecSel = document.getElementById("revokeLectureSelect");

        function escLocal(s) {
          return String(s ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
        }

        function normCode(raw) {
          const s = String(raw || "").trim().toUpperCase();
          if (!s) return "";
          if (/^MO\d+$/.test(s) || s.startsWith("MY")) return s;
          const digits = s.replace(/\D+/g, "").slice(0, 3);
          return digits ? "MY" + digits : "";
        }

        function refreshLectureDropdowns() {
          const g = (gradeSel?.value || "").trim();
          const filtered = lecturesData.filter(l => !g || String(l.grade) === g);
          if (!filtered.length) {
            lecSel.innerHTML = '<option value="">لا توجد محاضرات لهذا الصف</option>';
          } else {
            lecSel.innerHTML = filtered.map(l =>
              '<option value="' + escLocal(l.id) + '">' + escLocal(l.title) + ' (' + escLocal(l.branch) + ')</option>'
            ).join("");
          }
          syncHiddenFields();
          lookupCodeAndShowName();
          renderConfirmedCodesList();
        }

        function syncHiddenFields() {
          if (hiddenGrade) hiddenGrade.value = (gradeSel?.value || "").trim();
          if (hiddenLecId) hiddenLecId.value = (lecSel?.value || "").trim();
        }

        function lookupCodeAndShowName() {
          const raw = (codeInput?.value || "").trim();
          if (!raw) {
            lookupBox.style.display = "none";
            lookupBox.innerHTML = "";
            return;
          }
          const normalized = normCode(raw);
          const matchedStudent = centerStudentsData.find(st =>
            String(st.center_code || "").trim().toUpperCase() === normalized ||
            String(st.center_code || "").trim().toUpperCase() === raw.toUpperCase()
          );

          lookupBox.style.display = "flex";
          if (matchedStudent) {
            lookupBox.innerHTML =
              '<div>' +
                '<span class="pill pill-ok">الكود موجود ✓</span> ' +
                '<strong style="margin-right:6px;">اسم الطالب: ' + escLocal(matchedStudent.full_name) + '</strong>' +
                '<span class="muted" style="font-size:0.82rem;"> • كود: ' + escLocal(matchedStudent.center_code) + ' • ' + escLocal(matchedStudent.grade) + '</span>' +
              '</div>';
          } else {
            lookupBox.innerHTML =
              '<div>' +
                '<span class="pill pill-err">تنبيه</span> ' +
                '<strong style="margin-right:6px;">لا يوجد طالب سنتر مسجل بهذا الكود (' + escLocal(normalized) + ') حالياً</strong>' +
              '</div>';
          }
        }

        function renderConfirmedCodesList() {
          const g = (gradeSel?.value || "").trim();
          const selectedLecId = (lecSel?.value || "").trim();
          const lecObj = lecturesData.find(l => String(l.id) === selectedLecId);
          const attendedCodes = Array.isArray(lecObj?.attended_codes) ? lecObj.attended_codes : [];

          const manuallyUnlockedStudents = centerStudentsData.filter(st =>
            (!g || String(st.grade) === g) &&
            Array.isArray(st.unlocked_lectures) &&
            st.unlocked_lectures.includes(selectedLecId)
          );

          const rows = [];
          attendedCodes.forEach(c => {
            const stMatch = centerStudentsData.find(s => String(s.center_code || "").toUpperCase() === String(c).toUpperCase());
            rows.push(
              '<div class="row">' +
                '<div>' +
                  '<span class="pill pill-ok">مفعّل ✓</span> ' +
                  '<strong>' + escLocal(c) + '</strong>' +
                  (stMatch ? (' — <span>' + escLocal(stMatch.full_name) + '</span>') : '') +
                '</div>' +
                '<span class="muted" style="font-size:0.8rem;">تم تأكيد حضوره</span>' +
              '</div>'
            );
          });

          manuallyUnlockedStudents.forEach(st => {
            if (!attendedCodes.some(c => String(c).toUpperCase() === String(st.center_code).toUpperCase())) {
              rows.push(
                '<div class="row">' +
                  '<div>' +
                    '<span class="pill pill-ok">مفعّل ✓</span> ' +
                    '<strong>' + escLocal(st.center_code || "-") + '</strong> — <span>' + escLocal(st.full_name) + '</span>' +
                  '</div>' +
                  '<span class="muted" style="font-size:0.8rem;">مفتوحة للطالب</span>' +
                '</div>'
              );
            }
          });

          confirmedBelowBox.innerHTML =
            '<h4 style="font-weight:900; margin-bottom:6px;">الأكواد والطلاب الذين تم تفعيلهم وتأكيدهم لهذه المحاضرة:</h4>' +
            (rows.length ? rows.join("") : '<div class="muted" style="font-size:0.84rem;">لم يتم تأكيد أي كود لهذه المحاضرة بعد.</div>');
        }

        function refreshRevokeDropdowns() {
          const g = (revGradeSel?.value || "").trim();
          const stList = centerStudentsData.filter(s => !g || String(s.grade) === g);
          const lecList = lecturesData.filter(l => !g || String(l.grade) === g);

          revStudentSel.innerHTML = stList.length
            ? stList.map(s => '<option value="' + escLocal(s.phone) + '">' + escLocal(s.full_name) + ' (' + escLocal(s.center_code || s.phone) + ')</option>').join("")
            : '<option value="">لا يوجد طلاب سنتر في هذا الصف</option>';

          revLecSel.innerHTML = lecList.length
            ? lecList.map(l => '<option value="' + escLocal(l.id) + '">' + escLocal(l.title) + ' (' + escLocal(l.branch) + ')</option>').join("")
            : '<option value="">لا توجد محاضرات في هذا الصف</option>';
        }

        gradeSel?.addEventListener("change", refreshLectureDropdowns);
        lecSel?.addEventListener("change", function () {
          syncHiddenFields();
          renderConfirmedCodesList();
        });
        codeInput?.addEventListener("input", lookupCodeAndShowName);

        formEl?.addEventListener("submit", function () {
          syncHiddenFields();
          if (codeInput && codeInput.value.trim()) {
            codeInput.value = normCode(codeInput.value);
          }
        });

        revGradeSel?.addEventListener("change", refreshRevokeDropdowns);

        refreshLectureDropdowns();
        refreshRevokeDropdowns();
        if (codeInput) codeInput.value = "";
      })();
    </script>
  `;

  const resultRowsHtml = (recitationResults || []).slice()
    .sort((a, b) => String(b.updated_at || "").localeCompare(String(a.updated_at || "")))
    .map(result => `
      <div class="row">
        <div>
          <strong>${esc(result.student_name || "طالب")}</strong>
          <span class="pill pill-ok">كود: ${esc(result.student_code || "-")}</span>
          <span class="pill pill-warn">${esc(result.student_grade || "")}</span>
          <div class="muted" style="font-size:.82rem;margin-top:3px;">${esc(result.assessment_title || result.lecture_title || "الحصة")} • ${esc(result.student_grade || "")}</div>
        </div>
        <strong class="pill pill-ok" style="font-size:1.05rem;">${esc(result.score ?? "")}${result.total ? ` / ${esc(result.total)}` : ""}</strong>
      </div>
    `).join("") || `<p class="muted">لم تُسجّل درجات تسميع بعد.</p>`;
  const resultAssessmentPayload = [
    ...allExams.map(exam => {
      const linkedLecture = allLectures.find(lecture => String(lecture.id) === String(exam.lecture_id || ""));
      return {
        id: String(exam.id || ""),
        type: "exam",
        title: String(exam.title || ""),
        lecture_title: String(linkedLecture?.title || ""),
        branch: String(exam.branch || linkedLecture?.branch || ""),
        grade: String(linkedLecture?.grade || exam.grade || "")
      };
    }),
    ...allLectures.map(lecture => ({
      id: String(lecture.id || ""),
      type: "lecture",
      title: String(lecture.title || ""),
      lecture_title: String(lecture.title || ""),
      branch: String(lecture.branch || ""),
      grade: String(lecture.grade || "")
    }))
  ];
  const resultStudentPayload = centerStudents.map(st => ({
    full_name: String(st.full_name || ""),
    center_code: normalizeCenterCode(st.center_code || ""),
    grade: String(st.grade || "")
  }));
  const recitationResultsHtml = `
    <div class="card">
      <h3 style="font-weight:900;margin-bottom:6px;">درجة امتحان أو حصة</h3>
      <p class="muted" style="font-size:.86rem;margin-bottom:14px;">اختر الصف والامتحان أو الحصة، ثم أدخل كود الطالب ودرجته من 20.</p>
      <form method="post" action="/team/save-recitation-result" id="teamAssessmentResultForm" class="grid2">
        <input type="hidden" name="result_type" value="assessment" />
        <div class="field"><label>الصف الدراسي *</label><select name="student_grade" id="teamAssessmentGrade" required><option value="">اختر الصف أولاً</option>${GRADES.map(grade => `<option value="${esc(grade)}">${esc(grade)}</option>`).join("")}</select></div>
        <div class="field"><label>الامتحان / الحصة *</label><select name="assessment_id" id="teamAssessmentSelect" required><option value="">اختر الصف أولاً</option></select></div>
        <div class="field"><label>كود طالب السنتر *</label><input name="student_code" id="teamAssessmentCode" required autocomplete="off" placeholder="MY123" /></div>
        <div class="field"><label>الدرجة من 20 *</label><input name="score" type="number" min="0" max="20" step="0.5" required placeholder="مثال: 18" /></div>
        <div id="teamAssessmentLookup" class="row" style="display:none;grid-column:1/-1;"></div>
        <button type="submit" class="btn btn-blue" style="grid-column:1/-1;">حفظ درجة الامتحان / الحصة</button>
      </form>
    </div>
    <div class="card">
      <h3 style="font-weight:900;margin-bottom:6px;">إضافة درجة امتحان شامل</h3>
      <p class="muted" style="font-size:.86rem;margin-bottom:14px;">يمكن تسجيل درجة أي امتحان شامل لطالب سنتر، مع تحديد اسمه ودرجته من 20.</p>
      <form method="post" action="/team/save-recitation-result" id="teamComprehensiveResultForm" class="grid2">
        <input type="hidden" name="result_type" value="comprehensive" />
        <div class="field"><label>الصف الدراسي *</label><select name="student_grade" id="teamComprehensiveGrade" required><option value="">اختر الصف</option>${GRADES.map(grade => `<option value="${esc(grade)}">${esc(grade)}</option>`).join("")}</select></div>
        <div class="field"><label>اسم الامتحان الشامل *</label><input name="assessment_title" type="text" maxlength="100" required placeholder="مثال: امتحان شامل على الوحدة الأولى" /></div>
        <div class="field"><label>كود طالب السنتر *</label><input name="student_code" id="teamComprehensiveCode" required autocomplete="off" placeholder="MY123" /></div>
        <div class="field"><label>الدرجة من 20 *</label><input name="score" type="number" min="0" max="20" step="0.5" required placeholder="مثال: 18" /></div>
        <div id="teamComprehensiveLookup" class="row" style="display:none;grid-column:1/-1;"></div>
        <button type="submit" class="btn btn-teal" style="grid-column:1/-1;">حفظ درجة الامتحان الشامل</button>
      </form>
    </div>
    <div class="card">
      <h3 style="font-weight:900;margin-bottom:10px;">الدرجات المسجلة</h3>
      ${resultRowsHtml}
    </div>
    <script>
      (function () {
        const assessments = ${safeJsonForScript(resultAssessmentPayload)};
        const students = ${safeJsonForScript(resultStudentPayload)};
        function escapeHtml(value) {
          return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        }
        function normalizeCode(raw) {
          const value = String(raw || "").trim().toUpperCase();
          if (/^MO\d+$/.test(value) || value.startsWith("MY")) return value;
          const digits = value.replace(/\D/g, "").slice(0, 3);
          return digits ? "MY" + digits : "";
        }
        function setupAssessmentForm(grade, select) {
          grade.addEventListener("change", function () {
            if (!grade.value) {
              select.innerHTML = '<option value="">اختر الصف أولاً</option>';
              return;
            }
            const matches = assessments.filter(item => !item.grade || item.grade === grade.value);
            select.innerHTML = '<option value="">اختر الامتحان أو الحصة</option>' +
              matches.map(item => '<option value="' + escapeHtml(item.type + ":" + item.id) + '">' +
                escapeHtml((item.type === "exam" ? "امتحان: " : "حصة: ") + item.title +
                  (item.lecture_title && item.lecture_title !== item.title ? " — " + item.lecture_title : "") +
                  (item.branch ? " • " + item.branch : "")) + '</option>').join("");
            if (!matches.length) select.innerHTML = '<option value="">لا توجد امتحانات أو حصص لهذا الصف</option>';
          });
        }
        function setupStudentLookup(grade, code, lookup) {
          code.addEventListener("input", function () {
            const normalized = normalizeCode(code.value);
            lookup.style.display = normalized ? "flex" : "none";
            const student = students.find(item => normalizeCode(item.center_code) === normalized);
            lookup.innerHTML = student
              ? '<div><strong>الطالب: ' + escapeHtml(student.full_name) + '</strong> — ' +
                escapeHtml(student.grade) + ' • ' + escapeHtml(student.center_code) +
                (grade.value && student.grade !== grade.value ? '<div class="msg-err" style="margin:8px 0 0;">الطالب ليس في الصف المختار.</div>' : '') + '</div>'
              : (normalized ? '<div class="msg-err">لم يتم العثور على طالب سنتر بهذا الكود.</div>' : "");
          });
          grade.addEventListener("change", function () { code.dispatchEvent(new Event("input")); });
        }
        const assessmentGrade = document.getElementById("teamAssessmentGrade");
        setupAssessmentForm(assessmentGrade, document.getElementById("teamAssessmentSelect"));
        setupStudentLookup(assessmentGrade, document.getElementById("teamAssessmentCode"), document.getElementById("teamAssessmentLookup"));
        setupStudentLookup(
          document.getElementById("teamComprehensiveGrade"),
          document.getElementById("teamComprehensiveCode"),
          document.getElementById("teamComprehensiveLookup")
        );
      })();
    </script>
  `;

  return `
  <div class="card team-workspace">
    <div class="team-hero">
      <div class="team-brand-row">
        <div class="team-brand-mark">${dashboardIcon("team")}</div>
        <div>
          <span class="pill pill-ok">فريق العمليات التعليمية</span>
          <h2 style="font-weight:900; margin-top:5px;">أهلاً بك يا ${esc(teamSession.team_name)}</h2>
          <p style="color:rgba(248,242,229,.74); font-size:.84rem;">${esc(currentTeamSection.description)}</p>
          <div class="muted" style="font-size:0.78rem; margin-top:3px;">عضو الفريق • ${esc(teamSession.team_phone)}</div>
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-gold btn-sm" id="enableStaffPushBtn">${dashboardIcon("bell")}<span>تفعيل الإشعارات</span></button>
        <a class="btn btn-red btn-sm" href="/logout">${dashboardIcon("logout")}<span>تسجيل الخروج</span></a>
      </div>
    </div>

    <div class="kpi-grid" style="margin-bottom:20px;">
      <div class="kpi-card"><div><div class="kpi-num">${unansweredForumCount}</div><div class="kpi-lbl">رسائل المنتدى بلا رد</div></div><div class="kpi-icon-box">${dashboardIcon("forum")}</div></div>
      <div class="kpi-card teal-kpi"><div><div class="kpi-num">${unansweredSupportCount}</div><div class="kpi-lbl">محادثات دعم تنتظر الرد</div></div><div class="kpi-icon-box">${dashboardIcon("support")}</div></div>
      <div class="kpi-card gold-kpi"><div><div class="kpi-num">${allLectures.length}</div><div class="kpi-lbl">المحاضرات</div></div><div class="kpi-icon-box">${dashboardIcon("lectures")}</div></div>
    </div>

    <nav class="team-tabs" aria-label="أقسام لوحة التيم">
      ${teamNavigation.map(item => `<a class="btn ${activeTab === item.key ? "btn-blue" : "btn-out"} btn-sm" href="${item.href}" ${activeTab === item.key ? 'aria-current="page"' : ""}>${dashboardIcon(item.icon)}<span>${item.label}</span></a>`).join("")}
    </nav>

    ${teamSession.can_generate_codes ? `<div class="team-quick-card">
      <h3 class="team-quick-title" style="font-weight:900; margin-bottom:6px;"><span class="admin-nav-icon">${dashboardIcon("codes")}</span>توليد أكواد السنتر</h3>
      <p class="muted" style="font-size:0.85rem; margin-bottom:10px;">يمكنك إنشاء أكواد سنتر أو تفعيل فروع حسب الصلاحية التي منحها الأدمن.</p>
      <form method="post" action="/team/generate-codes" class="grid3" style="align-items:end;">
        <div class="field" style="margin:0;"><label>نوع الكود</label><select name="code_type"><option value="center">كود سنتر</option><option value="branch">كود فرع</option></select></div>
        <div class="field" style="margin:0;"><label>الفرع</label><select name="branch">${BRANCHES.map(branch => `<option value="${esc(branch)}">${esc(branch)}</option>`).join("")}</select></div>
        <div class="field" style="margin:0;"><label>عدد الأكواد *</label><input name="count" type="number" min="1" max="50" value="1" required /></div>
        <div style="grid-column:1/-1;"><button type="submit" class="btn btn-teal">توليد الأكواد</button></div>
      </form>
    </div>` : ""}

    ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
    ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}

    <div class="team-section-content" aria-label="${esc(currentTeamSection.title)}">
    ${activeTab === "codes" ? `<div class="card"><h3 style="font-weight:900; margin-bottom:10px;">أكواد الطلبة المنشأة</h3>${teamCodesHtml}</div>` : activeTab === "absence" ? absenceTabHtml : activeTab === "support" ? supportTabHtml : activeTab === "student_edit" ? studentEditHtml : activeTab === "results" ? recitationResultsHtml : `
      <h3 style="font-weight:900; margin-bottom:10px;">رسائل الطلاب في المنتدى</h3>
      ${postsHtml}
    `}
    </div>
  </div>

  <script>
    (function () {
      document.getElementById("enableStaffPushBtn")?.addEventListener("click", async function () {
        if (!("Notification" in window)) {
          alert("هذا المتصفح لا يدعم إشعارات الويب.");
          return;
        }
        const perm = await Notification.requestPermission();
        if (perm === "granted") {
          new Notification("${PLATFORM_NAME} — إشعارات التيم", {
            body: "سيصلك تنبيه عند وجود رسالة طالب لم يتم الرد عليها."
          });
        }
      });

      let lastAlertKey = localStorage.getItem("nb_team_last_alert") || "";
      let lastAlertAt = Number(localStorage.getItem("nb_team_last_alert_at") || 0);
      let teamAlertPollInFlight = false;
      async function pollTeamAlerts() {
        if (document.visibilityState !== "visible" || teamAlertPollInFlight) return;
        teamAlertPollInFlight = true;
        try {
          const res = await fetch("/api/staff/alerts");
          if (!res.ok) return;
          const d = await res.json();
          if (!d.pending || !d.latest_key) {
            lastAlertKey = "";
            lastAlertAt = 0;
            localStorage.removeItem("nb_team_last_alert");
            localStorage.removeItem("nb_team_last_alert_at");
            return;
          }
          const shouldNotify = d.latest_key !== lastAlertKey ||
            (!String(d.latest_key).startsWith("security_") && Date.now() - lastAlertAt >= 60000);
          if (shouldNotify) {
            lastAlertKey = d.latest_key;
            lastAlertAt = Date.now();
            localStorage.setItem("nb_team_last_alert", lastAlertKey);
            localStorage.setItem("nb_team_last_alert_at", String(lastAlertAt));
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification(d.title || "إشعار المنتدى", {
                body: d.body || ""
              });
            }
          }
        } catch {} finally {
          teamAlertPollInFlight = false;
        }
      }
      pollTeamAlerts();
      setInterval(pollTeamAlerts, 30000);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") pollTeamAlerts();
      });
    })();
  </script>`;
}

function renderAdminPage(settings, isAuthed, data, section, error, notice) {
  if (!isAuthed) {
    return `
    <div class="card" style="max-width:480px; margin:28px auto;">
      <h2 style="font-weight:900; margin-bottom:8px;">دخول الأدمن</h2>
      <p class="muted" style="font-size:0.86rem; margin-bottom:14px;">لوحة تحكم منصة ${PLATFORM_NAME} (الأدمن).</p>
      ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
      <form method="post" action="/admin/login" autocomplete="off">
        <div class="field"><label>اسم المستخدم</label><input name="username" type="text" required autocomplete="off" /></div>
        <div class="field"><label>كلمة المرور</label><input name="password" type="password" required autocomplete="new-password" placeholder="••••••••" /></div>
        <button type="submit" class="btn btn-blue" style="width:100%;">دخول الأدمن</button>
      </form>
    </div>`;
  }

  const activeSec = section || "students";
  const adminNavigationGroups = [
    {
      label: "إدارة الطلاب",
      items: [
        { section: "students", label: "طلاب المنصة", icon: "students", href: "/admin?section=students", description: "إدارة الحسابات والاشتراكات ومتابعة أداء الطلاب." },
        { section: "center_students", label: "طلاب السنتر", icon: "center", href: "/admin?section=center_students", description: "استعرض طلاب السنتر وبيانات اشتراكهم." },
        { section: "center_results", label: "نتائج تسميع السنتر", icon: "ranking", href: "/admin?section=center_results", description: "راجع درجات التسميع المسجلة لكل طالب وحصة." },
        { section: "activate_center_lectures", label: "تفعيل المحاضرات", icon: "activate", href: "/admin?section=activate_center_lectures", description: "تحكم في إتاحة محاضرات السنتر للطلاب." },
        { section: "ranking", label: "ترتيب الطلاب", icon: "ranking", href: "/admin?section=ranking", description: "قارن الأداء والنتائج بين الطلاب." }
      ]
    },
    {
      label: "التعليم والتواصل",
      items: [
        { section: "lectures", label: "المحاضرات", icon: "lectures", href: "/admin?section=lectures", description: "أدر الدروس والفيديوهات والمحتوى التعليمي." },
        { section: "exams", label: "الواجبات والامتحانات", icon: "exams", href: "/admin?section=exams", description: "أنشئ الاختبارات وتابع إجابات الطلاب." },
        { section: "forum", label: "منتدى الطلاب", icon: "forum", href: "/admin?section=forum", description: "تابع أسئلة الطلاب وردود فريق الإدارة." },
        { section: "support", label: "الدعم الفني", icon: "support", href: "/admin?section=support", description: "تابع محادثات الدعم والرسائل الجديدة." }
      ]
    },
    {
      label: "الأكواد والفريق",
      items: [
        { section: "codes", label: "الأكواد والخصومات", icon: "codes", href: "/admin?section=codes", description: "أنشئ أكواد التفعيل والخصومات وتابع استخدامها." },
        { section: "add_team", label: "فريق الإدارة", icon: "team", href: "/admin?section=add_team", description: "أضف أعضاء الفريق وحدد صلاحياتهم." }
      ]
    },
    {
      label: "المنصة",
      items: [
        { section: "settings", label: "الإعدادات", icon: "settings", href: "/admin?section=settings", description: "خصص بيانات المنصة والمظهر وروابط التواصل." }
      ]
    }
  ];
  const activeAdminItem = adminNavigationGroups.flatMap(group => group.items).find(item => item.section === activeSec) || adminNavigationGroups[0].items[0];
  const allLectures = sortLectures(data.lectures || []);
  const allExams = data.exams || [];
  const allSubmissions = data.submissions || [];
  const allWatched = data.watched || [];
  const allStudents = data.students || [];
  const allDiscounts = data.discounts || [];
  const allTeamMembers = data.teamMembers || [];
  const allRecitationResults = (data.recitationResults || []).slice().sort((a, b) =>
    String(b.updated_at || "").localeCompare(String(a.updated_at || ""))
  );
  const allForumPosts = (data.forumPosts || []).slice().sort((a, b) =>
    String(b.created_at || "").localeCompare(String(a.created_at || ""))
  );
  const allSupportThreads = (data.supportThreads || []).slice().sort((a, b) =>
    String(b.updated_at || "").localeCompare(String(a.updated_at || ""))
  );

  const codesRows = (data.codes || []).slice(-25).reverse().map(c => `
    <div class="row">
      <div>
        <strong class="copyable-code-val">${esc(c.code)}</strong> — <span class="pill pill-ok">${esc(c.type === "center" ? "كود سنتر (MY + 3 أرقام)" : "كود فرع: " + (c.branch || ""))}</span>
        <span class="pill ${c.used ? "pill-warn" : "pill-ok"}" style="margin-right:6px;">${c.used ? "مستخدم (" + esc(c.used_by || "") + ")" : "متاح"}</span>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button type="button" class="btn btn-out btn-sm copy-code-btn" data-code="${esc(c.code)}">نسخ الكود</button>
        <form method="post" action="/admin/delete-code" style="margin:0;">
          <input type="hidden" name="code_id" value="${esc(c.id)}" />
          <button type="submit" class="btn btn-red btn-sm">حذف الكود</button>
        </form>
      </div>
    </div>
  `).join("") || `<p class="muted">لا توجد أكواد مولدة بعد.</p>`;

  const teamMemberRows = allTeamMembers.slice().reverse().map(m => `
    <div class="row">
      <div>
        <strong>${esc(m.name)}</strong> — <span class="muted">هاتف: <strong>${esc(m.phone || "-")}</strong></span>
        <div style="margin-top:4px;"><span class="pill pill-ok">الكود: ${esc(m.code)}</span></div>
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <button type="button" class="btn btn-out btn-sm copy-code-btn" data-code="${esc(m.code)}">نسخ الكود</button>
        <form method="post" action="/admin/update-team" class="grid3" style="margin:0; min-width:420px;">
          <input type="hidden" name="team_id" value="${esc(m.id)}" />
          <input class="field" name="team_name" value="${esc(m.name)}" required aria-label="اسم عضو التيم" />
          <input class="field" name="team_phone" value="${esc(m.phone || "")}" required aria-label="رقم هاتف عضو التيم" />
          <input class="field" name="team_code" value="${esc(m.code || "")}" required aria-label="كود عضو التيم" />
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_forum" value="yes" ${m.can_forum !== false ? "checked" : ""} style="width:auto;" /> المنتدى: عرض الأسئلة والرد عليها وحذفها</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_support" value="yes" ${m.can_support !== false ? "checked" : ""} style="width:auto;" /> الدعم الفني: عرض المحادثات والرد عليها</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_attendance" value="yes" ${m.can_attendance !== false ? "checked" : ""} style="width:auto;" /> الحضور: تسجيل الغياب وفتح المحاضرات</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_manage_results" value="yes" ${m.can_manage_results !== false ? "checked" : ""} style="width:auto;" /> النتائج: تسجيل درجات الحصص والامتحانات من 20</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_edit_students" value="yes" ${m.can_edit_students ? "checked" : ""} style="width:auto;" /> الطلاب: تعديل بيانات الطلاب</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_reset_student_passwords" value="yes" ${m.can_reset_student_passwords ? "checked" : ""} style="width:auto;" /> الطلاب: السماح بتعيين كلمة مرور جديدة (لا يمكن عرض كلمة المرور الحالية)</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_generate_codes" value="yes" ${m.can_generate_codes ? "checked" : ""} style="width:auto;" /> الأكواد: إنشاء أكواد الطلبة وعرضها</label>
          <button type="submit" class="btn btn-blue btn-sm" style="grid-column:1/-1;">حفظ تعديل التيم</button>
        </form>
        <form method="post" action="/admin/delete-team" style="margin:0;">
          <input type="hidden" name="team_id" value="${esc(m.id)}" />
          <button type="submit" class="btn btn-red btn-sm">حذف عضو التيم</button>
        </form>
      </div>
    </div>
  `).join("") || `<p class="muted">لم يتم إضافة أي عضو تيم بعد.</p>`;

  const discountsRows = allDiscounts.slice().reverse().map(d => `
    <div class="row">
      <div>
        <strong>${esc(d.code)}</strong> — <span class="pill pill-warn">خصم ${esc(d.amount)} ج</span>
        <span class="pill ${d.used ? "pill-err" : "pill-ok"}" style="margin-right:6px;">${d.used ? "مُستخدم (لمرة واحدة)" : "متاح للاستخدام مرة واحدة"}</span>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button type="button" class="btn btn-out btn-sm copy-code-btn" data-code="${esc(d.code)}">نسخ الكود</button>
        <form method="post" action="/admin/delete-discount" style="margin:0;">
          <input type="hidden" name="discount_id" value="${esc(d.id)}" />
          <button type="submit" class="btn btn-red btn-sm">حذف كود الخصم</button>
        </form>
      </div>
    </div>
  `).join("") || `<p class="muted">لا توجد أكواد خصم مُنشأة حالياً.</p>`;

  const lecturesRows = allLectures.map(l => {
    const linkedHw = allExams.find(ex => String(ex.lecture_id || "") === String(l.id));
    const cItemsCount = Array.isArray(l.custom_items) ? l.custom_items.length : 0;
    return `
      <div class="row">
        <div>
          <label style="display:inline-flex; align-items:center; gap:6px; margin-bottom:6px;">
            <input type="checkbox" class="admin-lecture-select" form="bulkLectureDeleteForm" name="lecture_ids" value="${esc(l.id)}" style="width:auto;" />
            <span>تحديد للحذف الجماعي</span>
          </label>
          <strong>${esc(l.title)}</strong> — <span class="pill pill-ok">${esc(l.branch)}</span>
          <div class="muted" style="font-size:0.8rem;">${esc(l.grade || "")} • ${esc(l.track || "")} • ترتيب: ${esc(l.order_num ?? 0)} • عناصر داخل المحاضرة: ${cItemsCount} • ${l.is_locked ? "مقفولة للطلاب" : "مفتوحة للطلاب"}</div>
          <div style="margin-top:4px;">
            ${linkedHw
              ? `<span class="pill pill-ok">مرتبط بواجب: ${esc(linkedHw.title)} (${Array.isArray(linkedHw.questions) ? linkedHw.questions.length : 0} أسئلة)</span>`
              : `<span class="pill pill-warn">بدون واجب مرتبط بعد</span>`
            }
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a class="btn btn-gold btn-sm" href="/admin?section=exams&lecture_id=${encodeURIComponent(l.id)}">إضافة/تعديل أسئلة للدرس</a>
          <form method="post" action="/admin/toggle-lecture-visibility" style="margin:0;">
            <input type="hidden" name="lecture_id" value="${esc(l.id)}" />
            <input type="hidden" name="mode" value="${l.is_locked ? "unlock" : "lock"}" />
            <button type="submit" class="btn ${l.is_locked ? "btn-blue" : "btn-red"} btn-sm">${l.is_locked ? "فتح للطلاب" : "قفل للطلاب"}</button>
          </form>
        </div>
      </div>
    `;
  }).join("") || `<p class="muted">لا توجد محاضرات مضافة بعد.</p>`;

  const examsRows = allExams.slice().reverse().map(ex => {
    const lec = allLectures.find(l => String(l.id) === String(ex.lecture_id || ""));
    const qLen = Array.isArray(ex.questions) ? ex.questions.length : 0;
    return `
      <div class="row">
        <div>
          <strong>${esc(ex.title)}</strong> — <span class="pill pill-ok">${esc(ex.branch || "عام")}</span>
          <span class="exam-type-badge">${ex.exam_type === "comprehensive" ? "📚 امتحان شامل" : "✍️ اختبار عادي"}</span>
          <div class="muted" style="font-size:0.8rem;">
            ${esc(ex.grade || "كل الصفوف")}${ex.track ? ` • ${esc(ex.track)}` : ""} • عدد الأسئلة: ${qLen} ${lec ? `• واجب محاضرة: ${esc(lec.title)}` : "• اختبار عام"}
          </div>
        </div>
        <form method="post" action="/admin/delete-exam" style="margin:0;">
          <input type="hidden" name="exam_id" value="${esc(ex.id)}" />
          <button type="submit" class="btn btn-red btn-sm">حذف</button>
        </form>
      </div>
    `;
  }).join("") || `<p class="muted">لا توجد واجبات أو اختبارات منشورة بعد.</p>`;

  const adminForumRows = allForumPosts.map(p => `
    <div class="row forum-post-card" style="display:block;">
      <div class="forum-post-head">
        <div>
          <span class="forum-sender-tag forum-student-tag">رسالة طالب</span>
          <span class="pill pill-ok">${esc(p.branch || "فرع")}</span>
          <strong style="margin-right:6px;">الطالب: ${esc(p.student_name || "")}</strong>
          <span class="pill pill-warn">هاتف: ${esc(p.student_phone || "")}</span>
          <span class="pill pill-warn">الصف: ${esc(p.student_grade || "-")}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="muted" style="font-size:0.78rem;">${esc((p.created_at || "").slice(0, 16).replace("T", " "))}</span>
          <form method="post" action="/admin/delete-forum" style="margin:0;">
            <input type="hidden" name="post_id" value="${esc(p.id)}" />
            <button type="submit" class="btn btn-red btn-sm">حذف الرسالة</button>
          </form>
        </div>
      </div>
      <p class="forum-question-text" style="margin:8px 0; font-size:0.9rem;">${esc(p.message || "")}</p>
      ${p.image_url ? `<img class="ticket-img-thumb" src="${esc(p.image_url)}" alt="صورة المنتدى" onerror="this.style.display='none';" />` : ""}
      ${p.reply || p.reply_image_url || p.reply_audio_url ? `
        <div class="team-last-reply forum-reply-panel">
          <strong class="forum-sender-tag forum-team-tag">رد الأدمن/التيم • ${esc(p.replied_by || "الأدمن")}</strong>
          ${p.reply ? `<div class="forum-admin-reply" style="margin-top:5px;">${esc(p.reply)}</div>` : ""}
          ${p.reply_image_url ? `<img class="ticket-img-thumb" src="${esc(p.reply_image_url)}" alt="الصورة المرسلة في الرد" />` : ""}
          ${p.reply_audio_url ? `<audio controls controlsList="nodownload" preload="none" src="${esc(p.reply_audio_url)}" style="display:block;width:min(100%,520px);margin-top:8px;"></audio>` : ""}
        </div>
      ` : ""}
      <form method="post" action="/admin/reply-forum" class="forum-reply-form" data-has-audio="${Boolean(p.reply_audio_url)}" data-has-image="${Boolean(p.reply_image_url)}" style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
        <input type="hidden" name="post_id" value="${esc(p.id)}" />
        <input type="hidden" name="reply_image_url" />
        <input type="hidden" name="reply_audio_url" />
        <input type="hidden" name="remove_reply_image" value="" />
        <input type="hidden" name="remove_reply_audio" value="" />
        <input type="text" name="reply" value="${esc(p.reply || "")}" placeholder="اكتب ردك في المنتدى..." style="flex:1; min-width:220px;" />
        <input type="file" class="forum-reply-image-file" accept="image/*" aria-label="إرفاق صورة" />
        <button type="button" class="btn btn-out btn-sm forum-reply-record">🎙️ ابدأ التسجيل</button>
        <input type="file" class="forum-reply-audio-file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.webm,.mpeg,.mp4" aria-label="إرفاق ملف صوتي" />
        <button type="submit" class="btn btn-blue btn-sm">رد</button>
      </form>
    </div>
  `).join("") || `<p class="muted">لا توجد مشاركات في المنتدى حتى الآن.</p>`;

  const supportRows = allSupportThreads.map(th => {
    const msgs = Array.isArray(th.messages) ? th.messages : [];
    const msgsHtml = msgs.map(m => `
      <div class="${m.sender === "admin" ? "chat-bubble-admin" : "chat-bubble-user"}" style="margin-top:6px;">
        <div style="font-size:0.72rem; opacity:0.82;">${m.sender === "admin" ? ("رد " + esc(m.sender_name || "الأدمن")) : esc(th.visitor_name || "مستخدم")}</div>
        ${m.text ? `<div>${esc(m.text)}</div>` : ""}
        ${m.image_url ? `<img class="chat-msg-img" src="${esc(m.image_url)}" alt="صورة مرفقة" />` : ""}
        ${m.audio_url ? `<audio controls preload="none" src="${esc(m.audio_url)}" style="display:block;width:min(100%,520px);margin-top:8px;"></audio>` : ""}
      </div>
    `).join("");

    return `
      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
          <div>
            <span class="pill pill-ok">${esc(th.visitor_name || "بدون اسم")}</span>
            ${th.student_phone ? `<span class="muted" style="font-size:0.82rem; margin-right:6px;">هاتف: ${esc(th.student_phone)}</span>` : ""}
          </div>
          <span class="muted" style="font-size:0.78rem;">${esc((th.updated_at || "").slice(0, 16).replace("T", " "))}</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
          ${msgsHtml || `<div class="muted" style="font-size:0.85rem;">تم تسجيل الاسم ولم تُرسل رسالة بعد.</div>`}
        </div>
        <form method="post" action="/admin/support-reply" class="forum-reply-form" style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="hidden" name="session_id" value="${esc(th.id)}" />
          <input type="hidden" name="image_url" />
          <input type="hidden" name="audio_url" />
          <input type="text" name="reply_text" placeholder="اكتب رد الدعم الفني هنا..." style="flex:1; min-width:220px;" />
          <input type="file" class="forum-reply-image-file" accept="image/*" aria-label="إرفاق صورة" />
          <button type="button" class="btn btn-out btn-sm forum-reply-record">🎙️ ابدأ التسجيل</button>
          <input type="file" class="forum-reply-audio-file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.webm,.mpeg,.mp4" aria-label="إرفاق ملف صوتي" />
          <button type="submit" class="btn btn-blue btn-sm">إرسال الرد</button>
        </form>
      </div>
    `;
  }).join("") || `<div class="card"><p class="muted">لا توجد محادثات دعم فني حتى الآن.</p></div>`;

  let sectionHtml = "";
  if (activeSec === "activate_center_lectures") {
    const centerStudentsData = allStudents
      .filter(st => Boolean(st.is_center_student || st.center_code))
      .map((st, idx) => ({
        idx,
        full_name: String(st.full_name || ""),
        phone: String(st.phone || ""),
        center_code: String(st.center_code || ""),
        grade: String(st.grade || ""),
        track: String(st.track || ""),
        unlocked_lectures: Array.isArray(st.unlocked_lectures) ? st.unlocked_lectures.map(String) : [],
        locked_lectures: Array.isArray(st.locked_lectures) ? st.locked_lectures.map(String) : []
      }));

    const lecturesForCenterControl = allLectures.map(l => ({
      id: String(l.id || ""),
      title: String(l.title || ""),
      branch: String(l.branch || ""),
      grade: String(l.grade || ""),
      requires_attendance: Boolean(l.requires_attendance),
      attended_codes: Array.isArray(l.attended_codes) ? l.attended_codes.map(c => String(c || "").trim().toUpperCase()) : []
    }));

    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:6px;">تفعيل طلاب سنتر — فتح وقفل المحاضرات لكل طالب</h3>
        <p class="muted" style="font-size:0.85rem; margin-bottom:12px;">اختر الصف الدراسي ثم اضغط على الطالب لتفعيل وفتح المحاضرة التي تريدها له أو قفلها مرة أخرى في أي وقت.</p>

        <div class="field" style="max-width:420px;">
          <label>اختر الصف الدراسي</label>
          <select id="actCenterGradeSelect">
            <option value="">— اختر الصف لعرض طلاب السنتر —</option>
            ${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
          </select>
        </div>

        <div id="actCenterStudentsList"></div>
        <div id="actCenterStudentControlBox" class="student-detail-box" style="display:none;"></div>
      </div>

      <script>
        (function () {
          const studentsData = ${safeJsonForScript(centerStudentsData)};
          const lecturesData = ${safeJsonForScript(lecturesForCenterControl)};
          const gradeSel = document.getElementById("actCenterGradeSelect");
          const listBox = document.getElementById("actCenterStudentsList");
          const ctrlBox = document.getElementById("actCenterStudentControlBox");

          function escLocal(v) {
            return String(v ?? "")
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;");
          }

          function openCenterStudentController(stIdx) {
            const st = studentsData.find(x => Number(x.idx) === Number(stIdx));
            if (!st) return;

            const gradeLectures = lecturesData.filter(l => !st.grade || String(l.grade) === String(st.grade));
            const stCode = String(st.center_code || "").trim().toUpperCase();

            const lecsHtml = gradeLectures.length
              ? gradeLectures.map(function (lec) {
                  const isExplicitlyLocked = st.locked_lectures.includes(String(lec.id));
                  const isManualOpen = st.unlocked_lectures.includes(String(lec.id));
                  const isAttendedOpen = !lec.requires_attendance || (stCode && lec.attended_codes.includes(stCode));
                  const isCurrentlyOpen = !isExplicitlyLocked && (isManualOpen || isAttendedOpen);

                  return (
                    '<div class="row">' +
                      '<div>' +
                        '<span class="pill pill-ok">' + escLocal(lec.branch) + '</span> ' +
                        '<strong>' + escLocal(lec.title) + '</strong>' +
                        '<div style="margin-top:4px;">' +
                          (isCurrentlyOpen
                            ? '<span class="pill pill-ok">مفتوحة للطالب حالياً ✓</span>'
                            : '<span class="pill pill-err">مقفولة على الطالب 🔒</span>') +
                        '</div>' +
                      '</div>' +
                      '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                        '<form method="post" action="/admin/toggle-center-lecture" style="margin:0;">' +
                          '<input type="hidden" name="phone" value="' + escLocal(st.phone) + '" />' +
                          '<input type="hidden" name="lecture_id" value="' + escLocal(lec.id) + '" />' +
                          '<input type="hidden" name="mode" value="' + (isCurrentlyOpen ? "lock" : "unlock") + '" />' +
                          '<button type="submit" class="btn ' + (isCurrentlyOpen ? "btn-red" : "btn-blue") + ' btn-sm">' +
                            (isCurrentlyOpen ? "قفل المحاضرة" : "فتح المحاضرة") +
                          '</button>' +
                        '</form>' +
                      '</div>' +
                    '</div>'
                  );
                }).join("")
              : '<p class="muted">لا توجد محاضرات مضافة لهذا الصف بعد.</p>';

            ctrlBox.style.display = "block";
            ctrlBox.innerHTML =
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">' +
                '<div>' +
                  '<h4 style="font-weight:900; font-size:1.1rem;">الطالب: ' + escLocal(st.full_name) + '</h4>' +
                  '<div class="muted" style="font-size:0.84rem;">رقمه: <strong>' + escLocal(st.phone) + '</strong> • كود السنتر: <strong>' + escLocal(st.center_code || "-") + '</strong></div>' +
                '</div>' +
                '<button type="button" class="btn btn-out btn-sm" id="closeCenterCtrlBtn">إغلاق</button>' +
              '</div>' +
              '<div style="font-weight:900; margin-bottom:8px;">محاضرات الصف (' + escLocal(st.grade) + '):</div>' +
              lecsHtml;

            document.getElementById("closeCenterCtrlBtn")?.addEventListener("click", function () {
              ctrlBox.style.display = "none";
            });
            ctrlBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }

          function renderStudentsForGrade() {
            const g = (gradeSel?.value || "").trim();
            if (!g) {
              listBox.innerHTML = '<div class="muted" style="font-size:0.86rem;">اختر الصف الدراسي من القائمة أعلاه لعرض طلاب السنتر.</div>';
              return;
            }
            const list = studentsData.filter(x => String(x.grade) === g);
            if (!list.length) {
              listBox.innerHTML = '<div class="msg-err">لا يوجد طلاب سنتر في (' + escLocal(g) + ') حالياً.</div>';
              return;
            }
            listBox.innerHTML = list.map(function (st) {
              return (
                '<div class="row">' +
                  '<div>' +
                    '<strong>' + escLocal(st.full_name) + '</strong> — <span class="muted">' + escLocal(st.phone) + '</span>' +
                    '<div class="muted" style="font-size:0.8rem;">كود السنتر: <strong>' + escLocal(st.center_code || "-") + '</strong></div>' +
                  '</div>' +
                  '<button type="button" class="btn btn-blue btn-sm open-center-st-btn" data-st-idx="' + escLocal(st.idx) + '">تحكم في المحاضرات</button>' +
                '</div>'
              );
            }).join("");

            listBox.querySelectorAll(".open-center-st-btn").forEach(function (btn) {
              btn.addEventListener("click", function () {
                openCenterStudentController(btn.getAttribute("data-st-idx"));
              });
            });
          }

          gradeSel?.addEventListener("change", renderStudentsForGrade);
          renderStudentsForGrade();
        })();
      </script>
    `;
  } else if (activeSec === "add_team") {
    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:6px;">إضافة تيم الأدمن (الاسم + رقم الهاتف + الكود)</h3>
        <p class="muted" style="font-size:0.85rem; margin-bottom:14px;">أضف اسم عضو التيم ورقم هاتفه والكود الخاص به ليتمكن من الدخول لصفحة التيم الخاصة بالمنتدى والغياب (وجلسة واحدة على جهاز واحد).</p>
        <form method="post" action="/admin/create-team" class="grid3">
          <div class="field"><label>اسم عضو التيم *</label><input name="team_name" type="text" required placeholder="اكتب اسم عضو التيم..." /></div>
          <div class="field"><label>رقم الهاتف *</label><input name="team_phone" type="tel" required placeholder="01xxxxxxxxx" /></div>
          <div class="field"><label>كود التيم *</label><input name="team_code" type="text" required placeholder="اكتب الكود الخاص به..." /></div>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_forum" value="yes" checked style="width:auto;" /> المنتدى: عرض الأسئلة والرد عليها وحذفها</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_support" value="yes" checked style="width:auto;" /> الدعم الفني: عرض المحادثات والرد عليها</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_attendance" value="yes" checked style="width:auto;" /> الحضور: تسجيل الغياب وفتح المحاضرات</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_manage_results" value="yes" checked style="width:auto;" /> النتائج: تسجيل درجات الحصص والامتحانات من 20</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_edit_students" value="yes" style="width:auto;" /> الطلاب: تعديل بيانات الطلاب</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_reset_student_passwords" value="yes" style="width:auto;" /> الطلاب: السماح بتعيين كلمة مرور جديدة (لا يمكن عرض كلمة المرور الحالية)</label>
          <label style="grid-column:1/-1; display:flex; align-items:center; gap:8px;"><input type="checkbox" name="can_generate_codes" value="yes" style="width:auto;" /> الأكواد: إنشاء أكواد الطلبة</label>
          <div style="grid-column:1/-1;"><button type="submit" class="btn btn-teal">حفظ وإضافة عضو التيم</button></div>
        </form>
        <div style="margin-top:16px;">${teamMemberRows}</div>
      </div>
      <script>
        (function () {
          document.querySelectorAll(".copy-code-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
              const codeStr = btn.getAttribute("data-code") || "";
              if (!codeStr) return;
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(codeStr).catch(function () {});
              }
              const oldTxt = btn.textContent;
              btn.textContent = "تم النسخ ✓";
              setTimeout(function () { btn.textContent = oldTxt; }, 1400);
            });
          });
        })();
      </script>
    `;
  } else if (activeSec === "support") {
    sectionHtml = `
      <div style="margin-bottom:10px;">
        <h3 style="font-weight:900;">الدعم الفني</h3>
        <p class="muted" style="font-size:0.86rem;">رسائل وصور الدعم الفني الواردة من الشات المباشر والرد عليها.</p>
      </div>
      ${supportRows}
    `;
  } else if (activeSec === "forum") {
    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">منتدى فروع اللغة العربية — متابعة والرد أو الحذف</h3>
        ${adminForumRows}
      </div>
    `;
  } else if (activeSec === "codes") {
    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">توليد أكواد (السنتر MY وثلاثة أرقام / الفروع)</h3>
        <form method="post" action="/admin/generate-codes" class="grid3">
          <div class="field">
            <label>نوع الكود</label>
            <select name="code_type">
              <option value="center">كود سنتر (MY + 3 أرقام، لمرة واحدة)</option>
              <option value="branch">كود تفعيل فرع</option>
            </select>
          </div>
          <div class="field">
            <label>الفرع (لكود الفرع)</label>
            <select name="branch">${BRANCHES.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join("")}</select>
          </div>
          <div class="field">
            <label>عدد الأكواد</label>
            <input name="count" type="number" min="1" max="50" value="1" />
          </div>
          <div style="grid-column:1/-1;"><button type="submit" class="btn btn-teal">توليد الأكواد الآن</button></div>
        </form>
        <div style="margin-top:12px;">${codesRows}</div>
      </div>

      <div class="card">
        <h3 style="font-weight:900; margin-bottom:6px;">أكواد الخصم (اختيارية للطالب • تُستخدم مرة واحدة • قابلة للحذف)</h3>
        <p class="muted" style="font-size:0.84rem; margin-bottom:12px;">سعر الكورس الأساسي ${COURSE_PRICE_EGP} ج. أنشئ كود خصم بقيمة بالجنيه ليُستخدم مرة واحدة فقط أو احذفه في أي وقت.</p>
        <form method="post" action="/admin/create-discount" class="grid3">
          <div class="field">
            <label>كود الخصم (اختياري كتابته أو يُولّد تلقائياً)</label>
            <input name="discount_code" type="text" placeholder="مثال: NOUR100" />
          </div>
          <div class="field">
            <label>قيمة الخصم بالجنيه *</label>
            <input name="discount_amount" type="number" min="1" max="${COURSE_PRICE_EGP}" value="100" required />
          </div>
          <div class="field" style="display:flex; align-items:flex-end;">
            <button type="submit" class="btn btn-blue" style="width:100%;">إضافة كود خصم</button>
          </div>
        </form>
        <div style="margin-top:12px;">${discountsRows}</div>
      </div>

      <script>
        (function () {
          document.querySelectorAll(".copy-code-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
              const codeStr = btn.getAttribute("data-code") || "";
              if (!codeStr) return;
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(codeStr).catch(function () {});
              } else {
                const tmp = document.createElement("textarea");
                tmp.value = codeStr;
                document.body.appendChild(tmp);
                tmp.select();
                document.execCommand("copy");
                tmp.remove();
              }
              const oldTxt = btn.textContent;
              btn.textContent = "تم النسخ ✓";
              setTimeout(function () { btn.textContent = oldTxt; }, 1400);
            });
          });
        })();
      </script>
    `;
  } else if (activeSec === "lectures") {
    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">إضافة محاضرة والعناصر التي بداخلها بمزاجك</h3>
        <form method="post" action="/admin/add-lecture" id="addLectureCustomForm">
          <input type="hidden" name="custom_items_json" id="customItemsJsonInput" />
          <div class="grid2">
            <div class="field"><label>عنوان المحاضرة *</label><input name="title" type="text" required placeholder="مثال: المحاضرة الأولى — المبتدأ والخبر" /></div>
            <div class="field"><label>الفرع *</label><select name="branch" required>${BRANCHES.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join("")}</select></div>
            <div class="field"><label>الصف الدراسي *</label><select name="grade" required>${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}</select></div>
            <div class="field"><label>الشعبة</label><select name="track">${TRACKS.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join("")}</select></div>
            <div class="field"><label>رقم ترتيب الدرس في الفرع</label><input name="order_num" type="number" min="1" value="${allLectures.length + 1}" /></div>
            <div class="field"><label>رابط فيديو أو PDF أو كود iframe لمصدر مدعوم (اختياري إذا أضفت عناصر بالأسفل)</label><input name="video_url" type="text" placeholder="رابط مباشر أو كود iframe من Google Drive" /></div>
          </div>

          <div style="margin-top:10px; margin-bottom:8px;">
            <strong style="font-size:0.95rem;">الحاجات التي ستظهر داخل المحاضرة (أضف أو عدّل أو احذف كما تحب):</strong>
          </div>
          <div id="customLectureItemsBuilder"></div>
          <div style="margin:10px 0 16px;">
            <button type="button" class="btn btn-out btn-sm" id="addLectureItemBtn">+ إضافة عنصر جديد داخل المحاضرة</button>
          </div>

          <button type="submit" class="btn btn-blue" style="width:100%;">إضافة المحاضرة بالعناصر المحددة</button>
        </form>
        <form method="post" action="/admin/delete-lectures" id="bulkLectureDeleteForm" style="margin-top:16px;">
          <div class="grid2" style="align-items:end;">
            <div class="field" style="margin-bottom:0;">
              <label>حذف محاضرات صف كامل</label>
              <select name="grade" id="deleteLectureGrade">
                ${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
              </select>
            </div>
            <button type="submit" name="mode" value="grade" class="btn btn-red" onclick="return confirm('سيتم حذف كل محاضرات هذا الصف والواجبات المرتبطة بها. هل أنت متأكد؟')">حذف كل محاضرات الصف</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin:12px 0;">
            <button type="button" class="btn btn-out btn-sm" id="selectGradeLecturesBtn">تحديد محاضرات الصف</button>
            <button type="submit" name="mode" value="selected" class="btn btn-red btn-sm" onclick="return confirm('هل تريد حذف المحاضرات المحددة فقط؟')">حذف المحدد</button>
          </div>
        </form>
        <div>${lecturesRows}</div>
      </div>

      <script>
        (function () {
          const gradeSelect = document.getElementById("deleteLectureGrade");
          document.getElementById("selectGradeLecturesBtn")?.addEventListener("click", function () {
            const grade = gradeSelect?.value || "";
            document.querySelectorAll(".admin-lecture-select").forEach(function (checkbox) {
              const row = checkbox.closest(".row");
              const gradeText = row?.querySelector(".muted")?.textContent || "";
              checkbox.checked = !grade || gradeText.includes(grade);
            });
          });
          const builder = document.getElementById("customLectureItemsBuilder");
          const form = document.getElementById("addLectureCustomForm");
          const hiddenJson = document.getElementById("customItemsJsonInput");
          const defaults = ["الكتاب", "الشرح", "المذاكرة", "حل المقالي", "حل الكتب"];

          function addCustomItemRow(defaultTitle = "") {
            const box = document.createElement("div");
            box.className = "q-builder-card";
            box.innerHTML =
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">' +
                '<strong class="c-item-lbl">عنصر داخل المحاضرة</strong>' +
                '<button type="button" class="btn btn-red btn-sm rm-c-item">حذف العنصر</button>' +
              '</div>' +
              '<div class="grid2">' +
                '<div class="field"><label>اسم العنصر (مثلاً: الكتاب، الشرح، المذاكرة، حل المقالي، حل الكتب)</label>' +
                  '<input type="text" class="c-item-title" value="' + defaultTitle.replace(/"/g, "&quot;") + '" placeholder="اكتب اسم العنصر..." required />' +
                '</div>' +
                '<div class="field"><label>رابط فيديو أو PDF أو كود iframe لمصدر مدعوم (اختياري)</label>' +
                  '<input type="text" class="c-item-url" placeholder="رابط مباشر أو كود iframe من Google Drive" />' +
                '</div>' +
              '</div>' +
              '<div class="field"><label>شرح / ملاحظات تظهر للطالب عند الضغط على عرض</label>' +
                '<input type="text" class="c-item-note" placeholder="اكتب النص أو التعليمات للطالب..." />' +
              '</div>' +
              '<div class="field" style="margin-bottom:0;"><label>صورة مرفقة للعنصر (اختياري)</label>' +
                '<input type="file" accept="image/*" class="c-item-file" />' +
                '<input type="hidden" class="c-item-imgdata" />' +
                '<img class="ticket-img-thumb c-item-preview" style="display:none;" alt="معاينة" />' +
              '</div>';

            const fileEl = box.querySelector(".c-item-file");
            const imgDataEl = box.querySelector(".c-item-imgdata");
            const prevEl = box.querySelector(".c-item-preview");

            fileEl.addEventListener("change", function () {
              const f = fileEl.files && fileEl.files[0];
              if (!f) {
                imgDataEl.value = "";
                prevEl.src = "";
                prevEl.style.display = "none";
                return;
              }
              const r = new FileReader();
              r.onload = function () {
                const resStr = String(r.result || "");
                imgDataEl.value = resStr;
                prevEl.src = resStr;
                prevEl.style.display = "block";
              };
              r.readAsDataURL(f);
            });

            box.querySelector(".rm-c-item").addEventListener("click", function () {
              box.remove();
              renumberItems();
            });

            builder.appendChild(box);
            renumberItems();
          }

          function renumberItems() {
            builder.querySelectorAll(".q-builder-card").forEach(function (el, idx) {
              const l = el.querySelector(".c-item-lbl");
              if (l) l.textContent = "عنصر رقم " + (idx + 1);
            });
          }

          document.getElementById("addLectureItemBtn")?.addEventListener("click", function () {
            addCustomItemRow("");
          });

          defaults.forEach(function (t) {
            addCustomItemRow(t);
          });

          form?.addEventListener("submit", function () {
            const items = [];
            builder.querySelectorAll(".q-builder-card").forEach(function (el) {
              const t = el.querySelector(".c-item-title").value.trim();
              const u = el.querySelector(".c-item-url").value.trim();
              const n = el.querySelector(".c-item-note").value.trim();
              const img = el.querySelector(".c-item-imgdata").value.trim();
              if (t) {
                items.push({ title: t, url: u, note: n, image_url: img });
              }
            });
            hiddenJson.value = JSON.stringify(items);
          });
        })();
      </script>
    `;
  } else if (activeSec === "exams") {
    const preselectLecId = data.preselectLectureId || "";
    const lectureOptions = `<option value="">— اختبار عام (غير مرتبط بفتح درس) —</option>` +
      allLectures.map(l => `<option value="${esc(l.id)}" ${String(l.id) === String(preselectLecId) ? "selected" : ""}>واجب درس: ${esc(l.title)} (${esc(l.branch)})</option>`).join("");

    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:6px;">إنشاء واجب أو اختبار تفاعلي</h3>
        <p class="muted" style="font-size:0.85rem; margin-bottom:14px;">أنشئ اختباراً عادياً أو امتحاناً شاملاً محدداً بالصف والشعبة، وأضف أسئلة نصية أو مصورة مع تحديد الإجابة الصحيحة لكل سؤال.</p>

        <form method="post" action="/admin/add-exam" id="dynamicExamForm">
          <input type="hidden" name="questions_json" id="questionsJsonInput" />
          <div class="grid3">
            <div class="field"><label>عنوان الواجب / الاختبار *</label><input name="title" type="text" required placeholder="واجب المحاضرة الأولى" /></div>
            <div class="field"><label>الفرع *</label><select name="branch">${BRANCHES.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join("")}</select></div>
            <div class="field"><label>ربط بمحاضرة (لفتح الدرس التالي)</label><select name="lecture_id">${lectureOptions}</select></div>
          </div>
          <div class="grid3">
            <div class="field"><label for="examTypeSelect">نوع الامتحان *</label><select name="exam_type" id="examTypeSelect"><option value="standard">اختبار / واجب عادي</option><option value="comprehensive">امتحان شامل</option></select></div>
            <div class="field"><label for="examGradeSelect" id="examGradeLabel">الصف (اختياري)</label><select name="grade" id="examGradeSelect"><option value="">كل الصفوف</option>${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}</select></div>
            <div class="field"><label for="examTrackSelect" id="examTrackLabel">الشعبة (اختياري)</label><select name="track" id="examTrackSelect"><option value="">كل الشعب</option>${TRACKS.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join("")}</select></div>
          </div>
          <p class="muted" style="font-size:.8rem;margin:-4px 0 12px;">الامتحان الشامل يظهر فقط للطلاب المشتركين في الفرع والصف والشعبة المحددة.</p>

          <div id="questionsBuilderList"></div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; margin:12px 0;">
            <button type="button" class="btn btn-out btn-sm" id="addQuestionBtn">+ إضافة سؤال جديد</button>
            <button type="button" class="btn btn-gold btn-sm" id="presetFiveBtn">تجهيز 5 أسئلة افتراضية للدرس</button>
          </div>

          <button type="submit" class="btn btn-teal" style="width:100%;">حفظ ونشر الواجب / الاختبار</button>
        </form>
      </div>

      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">الواجبات والاختبارات المنشورة</h3>
        ${examsRows}
      </div>

      <script>
        (function () {
          const listEl = document.getElementById("questionsBuilderList");
          const formEl = document.getElementById("dynamicExamForm");
          const jsonInput = document.getElementById("questionsJsonInput");
          const examType = document.getElementById("examTypeSelect");
          const examGrade = document.getElementById("examGradeSelect");
          const examTrack = document.getElementById("examTrackSelect");
          const examGradeLabel = document.getElementById("examGradeLabel");
          const examTrackLabel = document.getElementById("examTrackLabel");
          function updateExamScope() {
            const comprehensive = examType?.value === "comprehensive";
            if (examGrade) examGrade.required = comprehensive;
            if (examTrack) examTrack.required = comprehensive;
            if (examGradeLabel) examGradeLabel.textContent = comprehensive ? "الصف *" : "الصف (اختياري)";
            if (examTrackLabel) examTrackLabel.textContent = comprehensive ? "الشعبة *" : "الشعبة (اختياري)";
          }
          examType?.addEventListener("change", updateExamScope);
          updateExamScope();

          function createOptionRow(qCard, optText = "", isChecked = false) {
            const radioName = qCard.dataset.radioName;
            const row = document.createElement("div");
            row.className = "opt-row";
            row.innerHTML =
              '<input type="radio" name="' + radioName + '" style="width:auto;" ' + (isChecked ? "checked" : "") + ' title="الإجابة الصحيحة" />' +
              '<input type="text" class="opt-text-input" placeholder="اكتب نص الاختيار..." value="' + optText.replace(/"/g, "&quot;") + '" required />' +
              '<button type="button" class="btn btn-red btn-sm remove-opt-btn">×</button>';
            row.querySelector(".remove-opt-btn").addEventListener("click", function () {
              if (qCard.querySelectorAll(".opt-row").length <= 2) {
                alert("يجب أن يحتوي السؤال على اختيارين على الأقل.");
                return;
              }
              const wasChecked = row.querySelector('input[type="radio"]').checked;
              row.remove();
              if (wasChecked) {
                const firstRadio = qCard.querySelector('input[type="radio"]');
                if (firstRadio) firstRadio.checked = true;
              }
            });
            qCard.querySelector(".opts-container").appendChild(row);
          }

          let qCounter = 0;
          function addQuestionCard(initialOpts = 4) {
            qCounter++;
            const radioName = "correct_q_" + qCounter + "_" + Date.now();
            const card = document.createElement("div");
            card.className = "q-builder-card";
            card.dataset.radioName = radioName;
            card.innerHTML =
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">' +
                '<strong class="q-title-lbl">سؤال</strong>' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;">' +
                  '<button type="button" class="btn btn-out btn-sm toggle-text-btn">سؤال كتابي</button>' +
                  '<button type="button" class="btn btn-out btn-sm toggle-img-btn">سؤال بصورة</button>' +
                  '<button type="button" class="btn btn-red btn-sm remove-q-btn">حذف السؤال</button>' +
                '</div>' +
              '</div>' +
              '<div class="field q-text-box"><input type="text" class="q-text-input" placeholder="اكتب نص السؤال هنا..." required /></div>' +
              '<div class="field q-img-box" style="display:none;">' +
                '<label style="font-size:0.82rem;">اختر صورة السؤال من الجهاز</label>' +
                '<input type="file" accept="image/*" class="q-img-file" />' +
                '<input type="hidden" class="q-img-data" />' +
                '<img class="ticket-img-thumb q-img-preview" style="display:none;" alt="صورة السؤال" />' +
              '</div>' +
              '<div style="font-size:0.82rem; font-weight:800; margin-bottom:4px;">الاختيارات (حدّد الدائرة بجانب الإجابة الصحيحة):</div>' +
              '<div class="opts-container"></div>' +
              '<button type="button" class="btn btn-out btn-sm add-opt-btn" style="margin-top:8px;">+ إضافة اختيار آخر</button>';

            const textInput = card.querySelector(".q-text-input");
            const textBox = card.querySelector(".q-text-box");
            const imgBox = card.querySelector(".q-img-box");
            const imgFile = card.querySelector(".q-img-file");
            const imgData = card.querySelector(".q-img-data");
            const imgPreview = card.querySelector(".q-img-preview");

            card.querySelector(".toggle-text-btn").addEventListener("click", function () {
              textBox.style.display = "block";
              imgBox.style.display = "none";
              textInput.required = true;
            });

            card.querySelector(".toggle-img-btn").addEventListener("click", function () {
              imgBox.style.display = "block";
              textInput.required = false;
              if (!textInput.value.trim()) textInput.value = "أجب عن السؤال الموضح في الصورة";
            });

            imgFile.addEventListener("change", function () {
              const file = imgFile.files && imgFile.files[0];
              if (!file) {
                imgData.value = "";
                imgPreview.src = "";
                imgPreview.style.display = "none";
                return;
              }
              const reader = new FileReader();
              reader.onload = function () {
                const urlVal = String(reader.result || "");
                imgData.value = urlVal;
                imgPreview.src = urlVal;
                imgPreview.style.display = "block";
              };
              reader.readAsDataURL(file);
            });

            card.querySelector(".remove-q-btn").addEventListener("click", function () {
              if (listEl.querySelectorAll(".q-builder-card").length <= 1) {
                alert("يجب وجود سؤال واحد على الأقل.");
                return;
              }
              card.remove();
              renumberQuestions();
            });

            card.querySelector(".add-opt-btn").addEventListener("click", function () {
              createOptionRow(card, "", false);
            });

            listEl.appendChild(card);
            for (let i = 0; i < initialOpts; i++) {
              createOptionRow(card, "", i === 0);
            }
            renumberQuestions();
          }

          function renumberQuestions() {
            listEl.querySelectorAll(".q-builder-card").forEach((c, idx) => {
              const lbl = c.querySelector(".q-title-lbl");
              if (lbl) lbl.textContent = "السؤال رقم " + (idx + 1);
            });
          }

          document.getElementById("addQuestionBtn")?.addEventListener("click", function () {
            addQuestionCard(4);
          });

          document.getElementById("presetFiveBtn")?.addEventListener("click", function () {
            listEl.innerHTML = "";
            for (let i = 0; i < 5; i++) addQuestionCard(4);
          });

          for (let i = 0; i < 5; i++) addQuestionCard(4);

          formEl?.addEventListener("submit", function (e) {
            const questions = [];
            const cards = listEl.querySelectorAll(".q-builder-card");
            let hasInvalidQuestion = false;
            cards.forEach((c) => {
              const qText = c.querySelector(".q-text-input").value.trim();
              const qImg = c.querySelector(".q-img-data").value.trim();
              const optRows = c.querySelectorAll(".opt-row");
              const options = [];
              let correctIdx = -1;
              optRows.forEach((r, idx) => {
                const txt = r.querySelector(".opt-text-input").value.trim();
                const checked = r.querySelector('input[type="radio"]').checked;
                if (checked) correctIdx = idx;
                options.push(txt);
              });
              if (!qText && !qImg) {
                hasInvalidQuestion = true;
                return;
              }
              if (options.length < 2 || options.some(function (option) { return !option; }) || correctIdx < 0) {
                hasInvalidQuestion = true;
                return;
              }
              if ((qText || qImg) && options.length >= 2) {
                questions.push({
                  text: qText || "سؤال صورة",
                  image_url: qImg,
                  options,
                  correct_idx: correctIdx
                });
              }
            });
            if (hasInvalidQuestion || questions.length !== cards.length) {
              e.preventDefault();
              alert("أكمل نص أو صورة كل سؤال، واكتب اختيارين على الأقل وحدد الإجابة الصحيحة.");
              return;
            }
            if (!questions.length) {
              e.preventDefault();
              alert("أضف سؤالاً واحداً على الأقل.");
              return;
            }
            jsonInput.value = JSON.stringify(questions);
          });
        })();
      </script>
    `;
  } else if (activeSec === "students") {
    const enrichedStudents = allStudents.map(st => ({
      student: st,
      metrics: computeStudentMetrics(st, allLectures, allExams, allSubmissions, allWatched)
    }));

    const studentItemsPayload = enrichedStudents.map((item, idx) => ({
      idx,
      id: String(item.student.id || ""),
      full_name: String(item.student.full_name || ""),
      phone: String(item.student.phone || ""),
      parent_phone: String(item.student.parent_phone || "-"),
      governorate: String(item.student.governorate || "-"),
      grade: String(item.student.grade || ""),
      track: String(item.student.track || ""),
      is_center_student: Boolean(item.student.is_center_student || item.student.center_code),
      center_code: String(item.student.center_code || ""),
      student_code: String(item.student.student_code || item.student.registration_code || item.student.code || ""),
      branches: Array.isArray(item.student.branches) ? item.student.branches.map(String) : [],
      watchedCount: item.metrics.watchedCount,
      pendingLectures: item.metrics.pendingLectures,
      solvedExamsCount: item.metrics.solvedExamsCount,
      pendingExams: item.metrics.pendingExams,
      avgPct: item.metrics.avgPct,
      performanceScore: item.metrics.performanceScore,
      performanceLabel: item.metrics.performanceLabel,
      submissions: (item.metrics.submissions || []).map(s => ({
        exam_title: String(s.exam_title || "اختبار"),
        branch: String(s.branch || "عام"),
        score: Number(s.score || 0),
        total: Number(s.total || 1),
        pct: Number(s.pct ?? Math.round((Number(s.score || 0) / Math.max(1, Number(s.total || 1))) * 100))
      }))
    }));

    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">طلاب المنصة</h3>
        <form method="post" action="/admin/delete-all-students" id="deleteAllStudentsForm" style="margin-bottom:14px;">
          <input type="hidden" name="confirm_all" value="" />
          <button type="submit" class="btn btn-red">حذف جميع الطلاب وبياناتهم</button>
        </form>
        <div class="grid2">
          <div class="field">
            <label>اختر الصف</label>
            <select id="studentGradeFilter">
              <option value="">كل الصفوف</option>
              ${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>ابحث بالاسم أو الكود أو رقم الهاتف</label>
            <input type="search" id="studentSearchFilter" placeholder="اكتب الاسم أو الكود أو رقم الهاتف..." autocomplete="off" />
          </div>
        </div>

        <div id="studentsListContainer"></div>

        <div id="selectedStudentProfile" class="student-detail-box" style="display:none;"></div>
      </div>

      <script>
        (function () {
          const allItems = ${safeJsonForScript(studentItemsPayload)};
          const allBranches = ${safeJsonForScript(BRANCHES)};
          const gradeEl = document.getElementById("studentGradeFilter");
          const searchEl = document.getElementById("studentSearchFilter");
          const listContainer = document.getElementById("studentsListContainer");
          const profileBox = document.getElementById("selectedStudentProfile");

          document.getElementById("deleteAllStudentsForm")?.addEventListener("submit", function (event) {
            if (!window.confirm("متأكد من حذف جميع الطلاب؟")) {
              event.preventDefault();
              return;
            }
            if (!window.confirm("تأكيد أخير: سيتم حذف كل حسابات الطلاب وبياناتهم نهائياً. هل تضغط نعم؟")) {
              event.preventDefault();
              return;
            }
            this.elements.confirm_all.value = "YES";
          });

          function escHtml(v) {
            return String(v ?? "")
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;");
          }

          function normalizeSearchValue(value) {
            return String(value ?? "")
              .normalize("NFKC")
              .replace(/[٠-٩]/g, function (digit) { return String(digit.charCodeAt(0) - 1632); })
              .replace(/[۰-۹]/g, function (digit) { return String(digit.charCodeAt(0) - 1776); })
              .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
              .toLowerCase()
              .replace(/[^a-z0-9\u0600-\u06FF@]/g, "");
          }

          function openStudentByIndex(studentIdx) {
            const st = allItems.find(x => Number(x.idx) === Number(studentIdx));
            if (!st) return;

            const subsHtml = st.submissions.length
              ? st.submissions.map(sub =>
                  '<div class="row" style="margin-top:6px;">' +
                    '<div><strong>' + escHtml(sub.exam_title) + '</strong> <span class="muted">(' + escHtml(sub.branch) + ')</span></div>' +
                    '<span class="pill pill-ok">درجته: ' + escHtml(sub.score) + ' / ' + escHtml(sub.total) + ' (' + escHtml(sub.pct) + '%)</span>' +
                  '</div>'
                ).join("")
              : '<div class="muted" style="font-size:0.85rem; margin-top:6px;">لم يحل أي امتحان بعد.</div>';

            const branchesHtml = st.branches.length
              ? st.branches.map(b =>
                  '<span class="pill pill-ok" style="margin-left:6px; display:inline-flex; align-items:center; gap:6px;">' +
                    '<span>' + escHtml(b) + '</span>' +
                    '<form method="post" action="/admin/revoke-branch" style="display:inline; margin:0;">' +
                      '<input type="hidden" name="phone" value="' + escHtml(st.phone) + '" />' +
                      '<input type="hidden" name="branch" value="' + escHtml(b) + '" />' +
                      '<button type="submit" style="border:none; background:#ef4444; color:#fff; border-radius:999px; padding:1px 7px; font-size:0.72rem; font-weight:800; cursor:pointer;">إلغاء التفعيل</button>' +
                    '</form>' +
                  '</span>'
                ).join("")
              : '<span class="pill pill-warn">لا يوجد فروع مفعلة</span>';

            const branchChecksHtml = allBranches.map(function (br) {
              const checked = st.branches.indexOf(br) !== -1 ? "checked" : "";
              return '<label class="branch-check-pill"><input type="checkbox" name="branches" value="' + escHtml(br) + '" ' + checked + ' /><span>' + escHtml(br) + '</span></label>';
            }).join("");

            profileBox.style.display = "block";
            profileBox.innerHTML =
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">' +
                '<h4 style="font-weight:900; font-size:1.12rem;">ملف الطالب: ' + escHtml(st.full_name) + '</h4>' +
                '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                  '<form method="post" action="/admin/delete-student" style="margin:0;">' +
                    '<input type="hidden" name="phone" value="' + escHtml(st.phone) + '" />' +
                    '<button type="submit" class="btn btn-red btn-sm">حذف الطالب</button>' +
                  '</form>' +
                  '<form method="post" action="/admin/terminate-student-sessions" style="margin:0;">' +
                    '<input type="hidden" name="phone" value="' + escHtml(st.phone) + '" />' +
                    '<button type="submit" class="btn btn-gold btn-sm">إنهاء جلسات الطالب</button>' +
                  '</form>' +
                  '<button type="button" class="btn btn-out btn-sm" id="closeStudentProfileBtn">إغلاق</button>' +
                '</div>' +
              '</div>' +
              '<form method="post" action="/admin/update-student" class="grid3" style="margin:10px 0 14px;">' +
                '<input type="hidden" name="old_phone" value="' + escHtml(st.phone) + '" />' +
                '<div class="field"><label>الاسم الرباعي</label><input name="full_name" value="' + escHtml(st.full_name) + '" required /></div>' +
                '<div class="field"><label>رقم الهاتف</label><input name="phone" value="' + escHtml(st.phone) + '" required /></div>' +
                '<div class="field"><label>رقم ولي الأمر</label><input name="parent_phone" value="' + escHtml(st.parent_phone === "-" ? "" : st.parent_phone) + '" /></div>' +
                '<div class="field"><label>المحافظة</label><input name="governorate" value="' + escHtml(st.governorate === "-" ? "" : st.governorate) + '" /></div>' +
                '<div class="field"><label>الصف</label><input name="grade" value="' + escHtml(st.grade) + '" required /></div>' +
                '<div class="field"><label>الشعبة</label><input name="track" value="' + escHtml(st.track) + '" required /></div>' +
                '<div class="field"><label>كود السنتر</label><input name="center_code" value="' + escHtml(st.center_code) + '" /></div>' +
                '<div class="field"><label>كلمة سر جديدة (اختياري، 8 أحرف على الأقل)</label><input name="password" type="password" autocomplete="new-password" minlength="8" /></div>' +
                '<div style="grid-column:1/-1;"><button type="submit" class="btn btn-teal btn-sm">حفظ تعديل بيانات الطالب</button></div>' +
              '</form>' +
              '<div class="row"><span>الاسم الرباعي</span><strong>' + escHtml(st.full_name) + '</strong></div>' +
              '<div class="row"><span>رقمه</span><strong>' + escHtml(st.phone) + '</strong></div>' +
              '<div class="row"><span>رقم ولي أمره</span><strong>' + escHtml(st.parent_phone) + '</strong></div>' +
              '<div class="row"><span>محافظته</span><strong>' + escHtml(st.governorate) + '</strong></div>' +
              '<div class="row"><span>كلمة سره</span><strong>لا تُعرض كلمات المرور لأسباب أمنية.</strong></div>' +
              '<div class="row"><span>متراكم كام محاضرة</span><strong>متراكم عليه: ' + escHtml(st.pendingLectures) + ' محاضرة (شاهد: ' + escHtml(st.watchedCount) + ')</strong></div>' +
              '<div class="row"><span>جايب كام في الامتحانات</span><strong>متوسط: ' + escHtml(st.avgPct) + '% • حل: ' + escHtml(st.solvedExamsCount) + ' • متراكم: ' + escHtml(st.pendingExams) + '</strong></div>' +
              '<div class="row" style="display:block;">' +
                '<div style="font-weight:800; margin-bottom:8px;">الفروع المفعلة وإلغاء تفعيل أي فرع:</div>' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">' + branchesHtml + '</div>' +
                '<form method="post" action="/admin/grant-branches" style="margin-top:8px;">' +
                  '<input type="hidden" name="phone" value="' + escHtml(st.phone) + '" />' +
                  '<div class="branch-toggle-grid">' + branchChecksHtml + '</div>' +
                  '<button type="submit" class="btn btn-teal btn-sm">تفعيل اشتراك الفروع المحددة</button>' +
                '</form>' +
              '</div>' +
              '<div style="margin-top:12px;"><div style="font-weight:900;">درجاته في الامتحانات:</div>' + subsHtml + '</div>';

            document.getElementById("closeStudentProfileBtn")?.addEventListener("click", function () {
              profileBox.style.display = "none";
            });
            profileBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }

          function renderByGrade() {
            const g = (gradeEl?.value || "").trim();
            const q = normalizeSearchValue(searchEl?.value || "");
            const filtered = allItems.filter(item => {
              if (g && String(item.grade) !== g) return false;
              if (!q) return true;
              const fields = [
                item.full_name,
                item.phone,
                item.center_code,
                item.student_code,
                item.id,
                item.is_center_student ? "MY" : ""
              ];
              return fields.some(field => normalizeSearchValue(field).includes(q));
            });

            if (!filtered.length) {
              listContainer.innerHTML = '<p class="muted">لا يوجد طلاب في هذا الصف حالياً.</p>';
              return;
            }

            listContainer.innerHTML = filtered.map(item =>
              '<div class="row">' +
                '<div>' +
                  '<strong>' + escHtml(item.full_name) + '</strong> — <span class="muted">' + escHtml(item.phone) + '</span>' +
                  '<div class="muted" style="font-size:0.8rem;">' + escHtml(item.grade) + ' (' + escHtml(item.track) + ') • متراكم: ' + escHtml(item.pendingLectures) + ' محاضرة • الامتحانات: ' + escHtml(item.avgPct) + '%</div>' +
                '</div>' +
                '<button type="button" class="btn btn-blue btn-sm open-st-btn" data-st-idx="' + escHtml(item.idx) + '">فتح ملف الطالب</button>' +
              '</div>'
            ).join("");

            listContainer.querySelectorAll(".open-st-btn").forEach(function (b) {
              b.addEventListener("click", function () {
                openStudentByIndex(b.getAttribute("data-st-idx"));
              });
            });
          }

          gradeEl?.addEventListener("change", renderByGrade);
          searchEl?.addEventListener("input", renderByGrade);
          renderByGrade();
        })();
      </script>
    `;
  } else if (activeSec === "center_students") {
    const centerStudentsList = allStudents
      .filter(st => Boolean(st.is_center_student || st.center_code))
      .map(st => ({
        full_name: String(st.full_name || ""),
        phone: String(st.phone || ""),
        center_code: String(st.center_code || ""),
        grade: String(st.grade || ""),
        track: String(st.track || ""),
      }));

    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:6px;">طلاب السنتر</h3>
        <p class="muted" style="font-size:0.85rem; margin-bottom:12px;">كل الطلاب الذين دخلوا بأكواد السنتر. اختر الصف لعرض طلابه:</p>
        <div class="field" style="max-width:420px;">
          <label>اختر الصف</label>
          <select id="centerGradeSelect">
            <option value="">— اختر الصف لعرض طلاب السنتر —</option>
            ${GRADES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
          </select>
        </div>
        <div id="centerStudentsListBox"></div>
      </div>

      <script>
        (function () {
          const centerItems = ${safeJsonForScript(centerStudentsList)};
          const selEl = document.getElementById("centerGradeSelect");
          const outBox = document.getElementById("centerStudentsListBox");

          function escLocal(v) {
            return String(v ?? "")
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;");
          }

          function drawCenterStudents() {
            const g = (selEl?.value || "").trim();
            if (!g) {
              outBox.innerHTML = '<div class="muted" style="font-size:0.86rem;">اختر الصف من القائمة أعلاه لعرض أسماء الطلاب وأرقامهم وأكوادهم.</div>';
              return;
            }
            const list = centerItems.filter(x => String(x.grade) === g);
            if (!list.length) {
              outBox.innerHTML = '<div class="msg-err">لا يوجد طلاب سنتر مسجلون في (' + escLocal(g) + ') بعد.</div>';
              return;
            }
            outBox.innerHTML = list.map(st =>
              '<div class="row" style="display:block;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
                  '<strong>' + escLocal(st.full_name) + '</strong>' +
                  '<span class="pill pill-ok">طالب سنتر ✓</span>' +
                '</div>' +
                '<div class="row" style="margin-top:8px;"><span>رقمه</span><strong>' + escLocal(st.phone) + '</strong></div>' +
                '<div class="row" style="margin-top:6px;"><span>كود السنتر</span><strong>' + escLocal(st.center_code || "-") + '</strong></div>' +
                '<div class="row" style="margin-top:6px;"><span>كلمة سره</span><strong>لا تُعرض كلمات المرور لأسباب أمنية.</strong></div>' +
              '</div>'
            ).join("");
          }

          selEl?.addEventListener("change", drawCenterStudents);
          drawCenterStudents();
        })();
      </script>
    `;
  } else if (activeSec === "center_results") {
    const centerPhoneSet = new Set(allStudents
      .filter(st => Boolean(st.is_center_student || st.center_code))
      .map(st => String(st.phone || "")));
    const adminResultAssessments = [
      ...allExams.map(exam => {
        const linkedLecture = allLectures.find(lecture => String(lecture.id) === String(exam.lecture_id || ""));
        return {
          id: String(exam.id || ""),
          type: "exam",
          title: String(exam.title || ""),
          lecture_title: String(linkedLecture?.title || ""),
          branch: String(exam.branch || linkedLecture?.branch || ""),
          grade: String(linkedLecture?.grade || exam.grade || "")
        };
      }),
      ...allLectures.map(lecture => ({
        id: String(lecture.id || ""),
        type: "lecture",
        title: String(lecture.title || ""),
        lecture_title: String(lecture.title || ""),
        branch: String(lecture.branch || ""),
        grade: String(lecture.grade || "")
      }))
    ];
    const adminCenterStudents = allStudents
      .filter(st => Boolean(st.is_center_student || st.center_code))
      .map(st => ({
        full_name: String(st.full_name || ""),
        center_code: normalizeCenterCode(st.center_code || ""),
        grade: String(st.grade || "")
      }));
    const resultEntryFormsHtml = `
      <div class="card">
        <h3 style="font-weight:900;margin-bottom:6px;">تسجيل درجة امتحان أو حصة</h3>
        <p class="muted" style="font-size:.86rem;margin-bottom:14px;">اختر الصف والامتحان أو الحصة، ثم أدخل كود الطالب ودرجته من 20.</p>
        <form method="post" action="/admin/save-recitation-result" id="adminAssessmentResultForm" class="grid2">
          <input type="hidden" name="result_type" value="assessment" />
          <div class="field"><label>الصف الدراسي *</label><select name="student_grade" id="adminAssessmentGrade" required><option value="">اختر الصف أولاً</option>${GRADES.map(grade => `<option value="${esc(grade)}">${esc(grade)}</option>`).join("")}</select></div>
          <div class="field"><label>الامتحان / الحصة *</label><select name="assessment_id" id="adminAssessmentSelect" required><option value="">اختر الصف أولاً</option></select></div>
          <div class="field"><label>كود طالب السنتر *</label><input name="student_code" required autocomplete="off" placeholder="MY123" /></div>
          <div class="field"><label>الدرجة من 20 *</label><input name="score" type="number" min="0" max="20" step="0.5" required placeholder="مثال: 18" /></div>
          <div id="adminAssessmentLookup" class="row" style="display:none;grid-column:1/-1;"></div>
          <button type="submit" class="btn btn-blue" style="grid-column:1/-1;">حفظ الدرجة</button>
        </form>
      </div>
      <div class="card">
        <h3 style="font-weight:900;margin-bottom:6px;">إضافة درجة امتحان شامل</h3>
        <p class="muted" style="font-size:.86rem;margin-bottom:14px;">يمكن تسجيل درجة أي امتحان شامل لطالب سنتر، مع تحديد اسمه ودرجته من 20.</p>
        <form method="post" action="/admin/save-recitation-result" id="adminComprehensiveResultForm" class="grid2">
          <input type="hidden" name="result_type" value="comprehensive" />
          <div class="field"><label>الصف الدراسي *</label><select name="student_grade" id="adminComprehensiveGrade" required><option value="">اختر الصف</option>${GRADES.map(grade => `<option value="${esc(grade)}">${esc(grade)}</option>`).join("")}</select></div>
          <div class="field"><label>اسم الامتحان الشامل *</label><input name="assessment_title" type="text" maxlength="100" required placeholder="مثال: امتحان شامل على الوحدة الأولى" /></div>
          <div class="field"><label>كود طالب السنتر *</label><input name="student_code" required autocomplete="off" placeholder="MY123" /></div>
          <div class="field"><label>الدرجة من 20 *</label><input name="score" type="number" min="0" max="20" step="0.5" required placeholder="مثال: 18" /></div>
          <div id="adminComprehensiveLookup" class="row" style="display:none;grid-column:1/-1;"></div>
          <button type="submit" class="btn btn-teal" style="grid-column:1/-1;">حفظ درجة الامتحان الشامل</button>
        </form>
      </div>
      <script>
        (function () {
          const assessments = ${safeJsonForScript(adminResultAssessments)};
          const students = ${safeJsonForScript(adminCenterStudents)};
          function escapeHtml(value) {
            return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
          }
          function normalizeCode(raw) {
            const value = String(raw || "").trim().toUpperCase();
            if (/^MO\\d+$/.test(value) || value.startsWith("MY")) return value;
            const digits = value.replace(/\\D/g, "").slice(0, 3);
            return digits ? "MY" + digits : "";
          }
          function setupAssessmentForm(grade, select) {
            grade.addEventListener("change", function () {
              if (!grade.value) {
                select.innerHTML = '<option value="">اختر الصف أولاً</option>';
                return;
              }
              const matches = assessments.filter(item => !item.grade || item.grade === grade.value);
              select.innerHTML = '<option value="">اختر الامتحان أو الحصة</option>' +
                matches.map(item => '<option value="' + escapeHtml(item.type + ":" + item.id) + '">' +
                  escapeHtml((item.type === "exam" ? "امتحان: " : "حصة: ") + item.title +
                    (item.lecture_title && item.lecture_title !== item.title ? " — " + item.lecture_title : "") +
                    (item.branch ? " • " + item.branch : "")) + '</option>').join("");
              if (!matches.length) select.innerHTML = '<option value="">لا توجد امتحانات أو حصص لهذا الصف</option>';
            });
          }
          function setupStudentLookup(grade, code, lookup) {
            code.addEventListener("input", function () {
              const normalized = normalizeCode(code.value);
              lookup.style.display = normalized ? "flex" : "none";
              const student = students.find(item => normalizeCode(item.center_code) === normalized);
              lookup.innerHTML = student
                ? '<div><strong>الطالب: ' + escapeHtml(student.full_name) + '</strong> — ' +
                  escapeHtml(student.grade) + ' • ' + escapeHtml(student.center_code) +
                  (grade.value && student.grade !== grade.value ? '<div class="msg-err" style="margin:8px 0 0;">الطالب ليس في الصف المختار.</div>' : '') + '</div>'
                : (normalized ? '<div class="msg-err">لم يتم العثور على طالب سنتر بهذا الكود.</div>' : "");
            });
            grade.addEventListener("change", function () { code.dispatchEvent(new Event("input")); });
          }
          const assessmentGrade = document.getElementById("adminAssessmentGrade");
          setupAssessmentForm(assessmentGrade, document.getElementById("adminAssessmentSelect"));
          setupStudentLookup(assessmentGrade, document.querySelector('#adminAssessmentResultForm input[name="student_code"]'), document.getElementById("adminAssessmentLookup"));
          setupStudentLookup(
            document.getElementById("adminComprehensiveGrade"),
            document.querySelector('#adminComprehensiveResultForm input[name="student_code"]'),
            document.getElementById("adminComprehensiveLookup")
          );
        })();
      </script>
    `;
    const rows = allRecitationResults
      .filter(result => centerPhoneSet.has(String(result.student_phone || "")))
      .map(result => `
        <div class="row">
          <div>
            <strong>${esc(result.student_name || "طالب")}</strong>
            <span class="pill pill-ok">كود: ${esc(result.student_code || "-")}</span>
            <div class="muted" style="font-size:.82rem;margin-top:3px;">${esc(result.student_grade || "")} • ${esc(result.assessment_title || result.lecture_title || "الحصة")} • ${esc(result.updated_by || "التيم")}</div>
          </div>
          <div style="text-align:center;"><strong class="pill pill-ok" style="font-size:1.05rem;">${esc(result.score ?? "")}${result.total ? ` / ${esc(result.total)}` : ""}</strong><div class="muted" style="font-size:.74rem;margin-top:4px;">${esc((result.updated_at || "").slice(0, 10))}</div></div>
        </div>
      `).join("");
    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900;margin-bottom:6px;">نتائج طلاب السنتر</h3>
        <p class="muted" style="font-size:.85rem;margin-bottom:12px;">درجات الحصص والامتحانات والامتحانات الشاملة المسجلة لكل طالب.</p>
        ${resultEntryFormsHtml}
        ${rows || `<p class="muted">لا توجد نتائج تسميع مسجلة بعد.</p>`}
      </div>
    `;
  } else if (activeSec === "ranking") {
    const selectedGrade = data.rankingGrade || GRADES[0];
    const rankedStudents = allStudents
      .filter(s => s.grade === selectedGrade)
      .map(st => ({
        student: st,
        metrics: computeStudentMetrics(st, allLectures, allExams, allSubmissions, allWatched)
      }))
      .sort((a, b) => b.metrics.performanceScore - a.metrics.performanceScore);

    const rankingRowsHtml = rankedStudents.map((entry, idx) => `
      <div class="row">
        <div>
          <span class="pill pill-ok">الترتيب #${idx + 1}</span>
          <strong style="margin-right:6px;">${esc(entry.student.full_name)}</strong>
          <span class="muted" style="font-size:0.85rem;">— هاتف: <strong>${esc(entry.student.phone)}</strong></span>
          <div class="muted" style="font-size:0.8rem; margin-top:3px;">
            الأداء: <strong>${esc(entry.metrics.performanceLabel)}</strong> (${entry.metrics.performanceScore}%) • متوسط الامتحانات: ${entry.metrics.avgPct}% • المحاضرات المشاهدة: ${entry.metrics.watchedCount}
          </div>
        </div>
        <span class="pill pill-warn">${entry.metrics.performanceScore}%</span>
      </div>
    `).join("") || `<p class="muted">لا يوجد طلاب مسجلون في هذا الصف بعد.</p>`;

    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">ترتيب الطلاب (من الأفضل أداءً للأقوى)</h3>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <a class="btn ${selectedGrade === GRADES[0] ? "btn-blue" : "btn-out"} btn-sm" href="/admin?section=ranking&rank_grade=${encodeURIComponent(GRADES[0])}">أولى ثانوي</a>
          <a class="btn ${selectedGrade === GRADES[1] ? "btn-blue" : "btn-out"} btn-sm" href="/admin?section=ranking&rank_grade=${encodeURIComponent(GRADES[1])}">تانية ثانوي</a>
          <a class="btn ${selectedGrade === GRADES[2] ? "btn-blue" : "btn-out"} btn-sm" href="/admin?section=ranking&rank_grade=${encodeURIComponent(GRADES[2])}">تالتة ثانوي</a>
        </div>
        ${rankingRowsHtml}
      </div>
    `;
  } else if (activeSec === "settings") {
    sectionHtml = `
      <div class="card">
        <h3 style="font-weight:900; margin-bottom:10px;">إعدادات المنصة وبيانات الأدمن في Firebase</h3>
        <form method="post" action="/admin/settings">
          <div class="grid2">
            <div class="field"><label>اسم مستخدم الأدمن</label><input name="admin_email" type="text" value="${esc(settings.admin_email)}" required autocomplete="username" /></div>
            <div class="field"><label>كلمة مرور جديدة للأدمن (8 أحرف على الأقل، اتركها فارغة للإبقاء على الحالية)</label><input name="new_admin_password" type="password" minlength="8" placeholder="••••••••" /></div>
          </div>
          <div class="grid2">
            <div class="field"><label>رقم فودافون كاش</label><input name="vodafone_number" type="text" value="${esc(settings.vodafone_number)}" /></div>
            <div class="field"><label>رقم واتساب استقبال طلبات الأكواد (قابل للتغيير من الأدمن)</label><input name="admin_whatsapp" type="text" value="${esc(settings.admin_whatsapp)}" required /></div>
          </div>
          <div class="grid3">
            <div class="field"><label>رابط فيسبوك</label><input name="facebook_url" type="text" value="${esc(settings.facebook_url)}" placeholder="https://facebook.com/..." /></div>
            <div class="field"><label>رابط تيك توك</label><input name="tiktok_url" type="text" value="${esc(settings.tiktok_url)}" placeholder="https://tiktok.com/@..." /></div>
          </div>
          <div class="field"><label>رمز إثبات Google Search Console (القيمة داخل content فقط)</label><input name="google_site_verification" type="text" value="${esc(settings.google_site_verification)}" placeholder="مثال: abc123..." /></div>
          <div class="field"><label>رابط صورة الأستاذ (اختياري)</label><input name="teacher_image" type="text" value="${esc(settings.teacher_image)}" /></div>
          <div class="field"><label>رسالة إشعار الطالب (اتركها فارغة لعدم ظهور الإشعار)</label><textarea name="global_notice" rows="3" placeholder="اكتب رسالة الإشعار هنا...">${esc(settings.global_notice)}</textarea></div>
          <div class="grid2">
            <div class="field"><label>رابط صورة الإشعار (اختياري)</label><input name="global_notice_image" type="url" value="${esc(settings.global_notice_image)}" placeholder="https://..." /></div>
            <div class="field"><label>ارتفاع الإشعار بالبكسل (80 إلى 800)</label><input name="global_notice_height" type="number" min="80" max="800" value="${esc(settings.global_notice_height || 180)}" /></div>
            <div class="field"><label>موعد بداية ظهور الإشعار (اختياري)</label><input name="global_notice_start" type="datetime-local" value="${esc(settings.global_notice_start)}" /></div>
            <div class="field"><label>موعد انتهاء ظهور الإشعار (اختياري)</label><input name="global_notice_end" type="datetime-local" value="${esc(settings.global_notice_end)}" /></div>
          </div>
          <h4 style="font-weight:900; margin:18px 0 8px;">صور الكورسات وترتيبها</h4>
          ${BRANCHES.map((branch, index) => {
            const course = settings.course_cards?.[branch] || {};
            return `
              <div class="row" style="display:block;">
                <strong>${esc(branch)}</strong>
                <div class="grid3" style="margin-top:8px;">
                  <div class="field"><label>رابط الصورة</label><input name="course_image_${index}" type="url" value="${esc(course.image_url || "")}" placeholder="https://..." /></div>
                  <div class="field"><label>عرض الصورة بالبكسل</label><input name="course_width_${index}" type="number" min="60" max="300" value="${esc(course.image_width || 94)}" /></div>
                  <div class="field"><label>ارتفاع الصورة بالبكسل</label><input name="course_height_${index}" type="number" min="70" max="300" value="${esc(course.image_height || 112)}" /></div>
                  <div class="field"><label>ترتيب ظهور الكورس</label><input name="course_order_${index}" type="number" min="1" max="${BRANCHES.length}" value="${esc(course.order_num || index + 1)}" /></div>
                </div>
              </div>
            `;
          }).join("")}
          <button type="submit" class="btn btn-blue">حفظ الإعدادات في Firebase</button>
        </form>
      </div>
    `;
  }

  return `
  <div class="dash-shell admin-shell" id="adminShell">
    <div class="admin-main">
      ${error ? `<div class="msg-err">${esc(error)}</div>` : ""}
      ${notice ? `<div class="msg-ok">${esc(notice)}</div>` : ""}
      <header class="admin-page-head">
        <div class="admin-page-heading">
          <div class="admin-page-mark">${dashboardIcon(activeAdminItem.icon)}</div>
          <div>
            <div class="admin-page-eyebrow">مركز إدارة ${esc(PLATFORM_NAME)}</div>
            <h1>${esc(activeAdminItem.label)}</h1>
            <p>${esc(activeAdminItem.description)}</p>
          </div>
        </div>
        <div class="admin-head-actions">
          <button type="button" class="btn btn-sm" id="enableStaffPushBtn" title="تفعيل إشعارات الجهاز">${dashboardIcon("bell")}<span>تفعيل الإشعارات</span></button>
        </div>
      </header>
      <div class="kpi-grid">
        <div class="kpi-card"><div><div class="kpi-num">${allStudents.length}</div><div class="kpi-lbl">إجمالي الطلاب</div></div><div class="kpi-icon-box">${dashboardIcon("students")}</div></div>
        <div class="kpi-card teal-kpi"><div><div class="kpi-num">${allLectures.length}</div><div class="kpi-lbl">المحاضرات المنشورة</div></div><div class="kpi-icon-box">${dashboardIcon("lectures")}</div></div>
        <div class="kpi-card gold-kpi"><div><div class="kpi-num">${allExams.length}</div><div class="kpi-lbl">الواجبات والامتحانات</div></div><div class="kpi-icon-box">${dashboardIcon("exams")}</div></div>
        <div class="kpi-card teal-kpi"><div><div class="kpi-num">${allForumPosts.length}</div><div class="kpi-lbl">مشاركات المنتدى</div></div><div class="kpi-icon-box">${dashboardIcon("forum")}</div></div>
      </div>
      ${sectionHtml}
    </div>
    <aside class="right-drawer">
      <div class="admin-sidebar-brand">
        <div class="admin-sidebar-emblem">${dashboardIcon("dashboard")}</div>
        <div><strong>${esc(PLATFORM_NAME)}</strong><small>بوابة إدارة المنصة</small></div>
      </div>
      <div class="drawer-top">
        <span class="drawer-title" style="font-weight:900;">القائمة الرئيسية</span>
        <button type="button" class="collapse-btn" id="collapseAdminBtn" aria-label="طي أو توسيع القائمة">⇄</button>
      </div>
      ${adminNavigationGroups.map(group => `
        <nav class="admin-menu-group" aria-label="${esc(group.label)}">
          <div class="admin-menu-caption">${esc(group.label)}</div>
          ${group.items.map(item => `<a class="nav-item-link admin-menu-icon-link ${activeSec === item.section ? "active" : ""}" href="${item.href}" ${activeSec === item.section ? 'aria-current="page"' : ""}><span class="admin-nav-icon">${dashboardIcon(item.icon)}</span><span class="nav-label">${esc(item.label)}</span></a>`).join("")}
        </nav>
      `).join("")}
      <a class="nav-item-link admin-logout" href="/logout"><span class="admin-nav-icon">${dashboardIcon("logout")}</span><span class="nav-label">تسجيل الخروج</span></a>
    </aside>
  </div>
  <script>
    document.getElementById("collapseAdminBtn")?.addEventListener("click", function () {
      document.getElementById("adminShell")?.classList.toggle("collapsed");
    });
    (function () {
      document.getElementById("enableStaffPushBtn")?.addEventListener("click", async function () {
        if (!("Notification" in window)) {
          alert("هذا المتصفح لا يدعم إشعارات الويب.");
          return;
        }
        const permission = await Notification.requestPermission();
        if (permission === "granted") new Notification("${PLATFORM_NAME} — إشعارات الإدارة", { body: "سيصلك تنبيه عند وجود رسالة طالب لم يتم الرد عليها." });
      });
      let lastKey = localStorage.getItem("nb_team_last_alert") || "";
      let lastAt = Number(localStorage.getItem("nb_team_last_alert_at") || 0);
      let adminAlertPollInFlight = false;
      async function poll() {
        if (document.visibilityState !== "visible" || adminAlertPollInFlight) return;
        adminAlertPollInFlight = true;
        try {
          const response = await fetch("/api/staff/alerts");
          if (!response.ok) return;
          const data = await response.json();
          if (!data.pending || !data.latest_key) {
            lastKey = "";
            lastAt = 0;
            localStorage.removeItem("nb_team_last_alert");
            localStorage.removeItem("nb_team_last_alert_at");
            return;
          }
          if (data.latest_key !== lastKey ||
            (!String(data.latest_key).startsWith("security_") && Date.now() - lastAt >= 60000)) {
            lastKey = data.latest_key;
            lastAt = Date.now();
            localStorage.setItem("nb_team_last_alert", lastKey);
            localStorage.setItem("nb_team_last_alert_at", String(lastAt));
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification(data.title || "رسالة طالب جديدة", { body: data.body || "" });
            }
          }
        } catch {} finally {
          adminAlertPollInFlight = false;
        }
      }
      poll();
      setInterval(poll, 30000);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") poll();
      });
    })();
  </script>`;
}

async function handleRequest(req, env) {
  const safeEnv = env || {};
  const url = new URL(req.url);
  const path = url.pathname;
  if (path === "/robots.txt") {
    return new Response(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /team\nDisallow: /student\nDisallow: /api/\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
      { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } }
    );
  }
  if (path === "/sitemap.xml") {
    const lastmod = new Date().toISOString().slice(0, 10);
    const urls = ["", "/about", "/privacy"].map(page =>
      `<url><loc>${SITE_ORIGIN}${page}</loc><lastmod>${lastmod}</lastmod></url>`
    ).join("");
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
      { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } }
    );
  }
  const secret = String(safeEnv.SESSION_SECRET || "");
  if (secret.length < 32) {
    return new Response("إعداد SESSION_SECRET مفقود أو أقصر من 32 حرفاً. أضفه كـ Worker Secret ثم أعد المحاولة.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
  const settings = await getSettings(safeEnv);

  const adminToken = getCookie(req, "nb_admin");
  const adminSession = await parseToken(adminToken, secret);
  const isAdminAuthed = Boolean(adminSession && adminSession.role === "admin");

  const teamToken = getCookie(req, "nb_team");
  const teamSessionParsed = await parseToken(teamToken, secret);
  let teamSession = null;
  if (teamSessionParsed && teamSessionParsed.role === "team" && teamSessionParsed.team_id) {
    const memberDoc = await fsGet(safeEnv, "team_members", teamSessionParsed.team_id);
    if (memberDoc && memberDoc.active_session_id === teamSessionParsed.sid) {
      teamSession = teamSessionParsed;
      teamSession.can_edit_students = Boolean(memberDoc.can_edit_students);
      teamSession.can_generate_codes = Boolean(memberDoc.can_generate_codes);
      teamSession.can_forum = memberDoc.can_forum !== false;
      teamSession.can_support = memberDoc.can_support !== false;
      teamSession.can_attendance = memberDoc.can_attendance !== false;
      teamSession.can_manage_results = memberDoc.can_manage_results !== false;
      teamSession.can_reset_student_passwords = Boolean(memberDoc.can_reset_student_passwords);
    }
  }

  const isStaff = Boolean(isAdminAuthed || teamSession);

  const studentToken = getCookie(req, "nb_student");
  const studentSession = await parseToken(studentToken, secret);
  let student = null;
  if (studentSession && studentSession.phone) {
    const stDoc = await fsGet(safeEnv, "students", studentSession.phone);
    if (stDoc && stDoc.active_session_id === studentSession.sid) {
      const lastActivity = Date.parse(stDoc.last_activity_at || "");
      const now = Date.now();
      if (!Number.isFinite(lastActivity) || now - lastActivity <= STUDENT_IDLE_TIMEOUT_MS) {
        student = stDoc;
        if (!Number.isFinite(lastActivity) || now - lastActivity >= 5 * 60 * 1000) {
          stDoc.last_activity_at = new Date(now).toISOString();
          await fsSet(safeEnv, "students", studentSession.phone, stDoc);
        }
      } else {
        stDoc.active_session_id = "";
        await fsSet(safeEnv, "students", studentSession.phone, stDoc);
      }
    }
  }

  if (path === "/api/session/check") {
    let kicked = false;
    let redirect = "/student?tab=login";
    let cookieToClear = "";
    if (studentToken) {
      const stDoc = studentSession?.phone
        ? await fsGet(safeEnv, "students", studentSession.phone)
        : null;
      const lastActivity = Date.parse(stDoc?.last_activity_at || "");
      if (
        !studentSession?.phone ||
        !stDoc ||
        stDoc.active_session_id !== studentSession.sid ||
        (Number.isFinite(lastActivity) && Date.now() - lastActivity > STUDENT_IDLE_TIMEOUT_MS)
      ) {
        kicked = true;
        redirect = "/student?tab=login";
        cookieToClear = "nb_student";
      }
    } else if (teamToken) {
      const mDoc = teamSessionParsed?.team_id
        ? await fsGet(safeEnv, "team_members", teamSessionParsed.team_id)
        : null;
      if (!mDoc || mDoc.active_session_id !== teamSessionParsed.sid) {
        kicked = true;
        redirect = "/team";
        cookieToClear = "nb_team";
      }
    }
    const headers = { "Content-Type": "application/json" };
    if (kicked) {
      headers["Set-Cookie"] = clearCookieHeader(cookieToClear);
    }
    return new Response(JSON.stringify({ kicked, redirect }), { headers });
  }

  if (path === "/api/student/video" && (req.method === "GET" || req.method === "HEAD")) {
    const jsonHeaders = { "Content-Type": "application/json", "Cache-Control": "no-store" };
    if (!student) {
      return new Response(JSON.stringify({ ok: false }), { status: 401, headers: jsonHeaders });
    }
    const lectureId = String(url.searchParams.get("lecture_id") || "").trim();
    const lecture = lectureId ? await fsGet(safeEnv, "lectures", lectureId) : null;
    const itemIndexParam = url.searchParams.get("item_index");
    const itemIndex = itemIndexParam === null ? -1 : Number(itemIndexParam);
    const item = itemIndexParam !== null && Number.isInteger(itemIndex) && itemIndex >= 0
      ? lecture?.custom_items?.[itemIndex]
      : null;
    const videoUrl = itemIndexParam === null ? lecture?.video_url : item?.url;
    if (!lecture || !isDirectVideoUrl(videoUrl) || isYoutubeUrl(videoUrl)) {
      return new Response(JSON.stringify({ ok: false }), { status: 404, headers: jsonHeaders });
    }
    const [lectures, exams, submissions] = await Promise.all([
      fsList(safeEnv, "lectures"),
      fsList(safeEnv, "exams"),
      fsList(safeEnv, "submissions")
    ]);
    if (!canStudentAccessLecture(student, lecture, lectures, exams, submissions)) {
      return new Response(JSON.stringify({ ok: false }), { status: 403, headers: jsonHeaders });
    }

    const sourceUrl = new URL(videoUrl);
    const hostname = sourceUrl.hostname.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname.endsWith(".local") ||
      hostname === "::1" ||
      /^127\./.test(hostname) ||
      /^10\./.test(hostname) ||
      /^192\.168\./.test(hostname) ||
      /^169\.254\./.test(hostname) ||
      /^172\.(?:1[6-9]|2\d|3[01])\./.test(hostname)
    ) {
      return new Response(JSON.stringify({ ok: false }), { status: 400, headers: jsonHeaders });
    }

    const upstreamHeaders = new Headers();
    const range = req.headers.get("Range");
    const ifRange = req.headers.get("If-Range");
    if (range) upstreamHeaders.set("Range", range);
    if (ifRange) upstreamHeaders.set("If-Range", ifRange);
    const upstream = await fetch(sourceUrl.toString(), {
      method: req.method,
      headers: upstreamHeaders,
      redirect: "manual"
    });
    if (upstream.status !== 200 && upstream.status !== 206) {
      return new Response("تعذر تحميل الفيديو من مصدره.", {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const contentType = upstream.headers.get("Content-Type") || "";
    if (!contentType.toLowerCase().startsWith("video/") && !/application\/octet-stream/i.test(contentType)) {
      return new Response("مصدر الفيديو أعاد نوع محتوى غير صالح.", {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const videoHeaders = new Headers({
      "Content-Type": contentType,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": upstream.headers.get("Accept-Ranges") || "bytes"
    });
    for (const headerName of ["Content-Length", "Content-Range", "Last-Modified", "ETag"]) {
      const value = upstream.headers.get(headerName);
      if (value) videoHeaders.set(headerName, value);
    }
    return new Response(req.method === "HEAD" ? null : upstream.body, {
      status: upstream.status,
      headers: videoHeaders
    });
  }

  if (path === "/api/staff/alerts") {
    if (!isStaff) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
      });
    }
    const [pendingForumRows, pendingSupportRows] = await Promise.all([
      (isAdminAuthed || teamSession?.can_forum) ? fsQuery(
        safeEnv,
        `SELECT id, data FROM docs
         WHERE col = 'forum_posts'
           AND COALESCE(json_extract(data, '$.reply'), '') = ''
           AND COALESCE(json_extract(data, '$.reply_image_url'), '') = ''
           AND COALESCE(json_extract(data, '$.reply_audio_url'), '') = ''
         ORDER BY json_extract(data, '$.created_at') DESC
         LIMIT 1`
      ) : Promise.resolve([]),
      (isAdminAuthed || teamSession?.can_support) ? fsQuery(
        safeEnv,
        `SELECT id, data FROM docs
         WHERE col = 'support_threads'
           AND json_extract(data, '$.messages[#-1].sender') = 'user'
         ORDER BY json_extract(data, '$.updated_at') DESC
         LIMIT 1`
      ) : Promise.resolve([])
    ]);
    const latestPendingForum = pendingForumRows[0] || null;
    const pendingSupportThread = pendingSupportRows[0] || null;
    const pendingSupportMessage = Array.isArray(pendingSupportThread?.messages)
      ? pendingSupportThread.messages[pendingSupportThread.messages.length - 1]
      : null;
    const pendingSupport = pendingSupportMessage
      ? { thread: pendingSupportThread, message: pendingSupportMessage }
      : null;

    const supportCreatedAt = pendingSupport?.message.at || pendingSupport?.thread.updated_at || "";
    const forumCreatedAt = latestPendingForum?.created_at || "";
    const useSupport = Boolean(pendingSupport && (!latestPendingForum || supportCreatedAt >= forumCreatedAt));
    if (isAdminAuthed) {
      const latestAuthEvents = await fsQuery(
        safeEnv,
        "SELECT id, data FROM docs WHERE col = 'auth_events' ORDER BY json_extract(data, '$.created_at') DESC LIMIT 1"
      );
      const latestAuthEvent = latestAuthEvents[0] || null;
      const latestPendingAt = useSupport ? supportCreatedAt : forumCreatedAt;
      if (latestAuthEvent && String(latestAuthEvent.created_at || "") >= latestPendingAt) {
        return new Response(JSON.stringify({
          pending: true,
          latest_key: `security_${latestAuthEvent.id}`,
          title: "تنبيه أمني: محاولات دخول مشبوهة",
          body: `${latestAuthEvent.message || "تم تسجيل محاولة دخول مرفوضة."}${latestAuthEvent.ip_address ? ` العنوان: ${latestAuthEvent.ip_address}` : ""}`
        }), { headers: { "Content-Type": "application/json" } });
      }
    }
    if (useSupport) {
      const message = pendingSupport.message;
      return new Response(JSON.stringify({
        pending: true,
        latest_key: `support_${pendingSupport.thread.id}_${message.id || message.at || ""}`,
        title: `رسالة دعم فني جديدة من ${pendingSupport.thread.visitor_name || "طالب"}`,
        body: String(message.text || "الطالب أرسل صورة أو تسجيلاً صوتياً").slice(0, 100)
      }), { headers: { "Content-Type": "application/json" } });
    }
    if (latestPendingForum) {
      return new Response(JSON.stringify({
        pending: true,
        latest_key: `forum_${latestPendingForum.id}`,
        title: `رسالة جديدة في المنتدى (${latestPendingForum.branch || ""})`,
        body: `${latestPendingForum.student_name || "طالب"}: ${String(latestPendingForum.message || "أرسل مرفقاً").slice(0, 100)}`
      }), { headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ pending: false, latest_key: "" }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (path === "/api/student/tutor" && req.method === "POST") {
    if (!student) {
      return new Response(JSON.stringify({ ok: false, answer: "يجب تسجيل الدخول أولاً لاستخدام المساعد." }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
      });
    }
    const isCenterSubscriber = Boolean(student.is_center_student || student.center_code || student.center_name);
    const subscribedBranches = isCenterSubscriber
      ? [...BRANCHES]
      : (Array.isArray(student.branches) ? student.branches.map(String).filter(Boolean) : []);
    if (subscribedBranches.length === 0) {
      return new Response(JSON.stringify({
        ok: false,
        answer: "لا يمكنك استخدام المساعد حتى تفعّل فرعاً واحداً على الأقل."
      }), {
        status: 403,
        headers: { "Content-Type": "application/json" }
      });
    }
    if (Number(req.headers.get("Content-Length") || 0) > MAX_IMAGE_BYTES * 1.5 + 20_000) {
      return new Response(JSON.stringify({ ok: false, answer: "حجم الطلب أكبر من المسموح." }), {
        status: 413,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    let body = {};
    try { body = await req.json(); } catch {}
    const question = String(body.question || "").trim();
    const imageData = String(body.image_data || "").trim();
    const wordCount = question ? question.split(/\s+/u).filter(Boolean).length : 0;
    if (question.length > 10000 || wordCount > MAX_TUTOR_QUESTION_WORDS) {
      return new Response(JSON.stringify({ ok: false, answer: `اكتب السؤال في ${MAX_TUTOR_QUESTION_WORDS} كلمة أو أقل.` }), {
        status: 413,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    if (!question && !imageData) {
      return new Response(JSON.stringify({ ok: false, answer: "اكتب السؤال أو المسألة أولاً." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const imageBytes = imageData ? imageDataUrlSize(imageData) : 0;
    if (imageData && (imageBytes < 0 || imageBytes > MAX_IMAGE_BYTES)) {
      return new Response(JSON.stringify({ ok: false, answer: "الصورة غير صالحة أو حجمها أكبر من المسموح." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const imageQuotaKey = `student-tutor-images:${normalizePhone(student.phone)}`;
    let imageQuota = await fsGet(safeEnv, "usage_quotas", imageQuotaKey);
    if (imageData) {
      imageQuota = await consumeQuota(safeEnv, imageQuotaKey, TUTOR_QUOTA_WINDOW_MS);
    }
    let imageWindowStart = Number(imageQuota?.windowStart || imageQuota?.window_start || Date.now());
    let imageCount = Number(imageQuota?.count || 0);
    if (imageWindowStart + TUTOR_QUOTA_WINDOW_MS <= Date.now()) {
      imageWindowStart = Date.now();
      imageCount = 0;
    }
    const tutorResetInMs = Math.max(0, imageWindowStart + TUTOR_QUOTA_WINDOW_MS - Date.now());
    const tutorUsage = {
      imagesRemaining: Math.max(0, TUTOR_IMAGE_LIMIT - imageCount),
      resetInMs: tutorResetInMs
    };
    if (imageData && imageCount > TUTOR_IMAGE_LIMIT) {
      const resetHours = Math.max(1, Math.ceil(tutorResetInMs / (60 * 60 * 1000)));
      const resetWhen = resetHours >= 20 ? "20 ساعة تقريباً" : `${resetHours} ساعة`;
      const answer = `استخدمت الصور الثلاث المسموح بها. تتجدد حصتك بعد ${resetWhen}، ويمكنك متابعة الأسئلة النصية الآن.`;
      return new Response(JSON.stringify({ ok: false, answer, usage: tutorUsage }), {
        status: 429,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    const asksAssistantName = /اسمك ايه|اسمك إيه|ما اسمك|مين انت|مين أنت|انت مين|أنت مين/i.test(question);
    const answer = asksAssistantName
      ? "أنا مساعد الطلاب الذكي، المساعد التعليمي لطلاب منصة محمد يوسف."
      : await callArabicTutor(safeEnv, question, student, imageData);
    return new Response(JSON.stringify({ ok: true, answer, usage: tutorUsage }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (path === "/api/student/alerts" && req.method === "GET") {
    if (!student) {
      return new Response(JSON.stringify({ items: [] }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
      });
    }
    const phone = normalizePhone(student.phone);
    const posts = await fsQuery(
      safeEnv,
      `SELECT id, data FROM docs
       WHERE col = 'forum_posts'
         AND json_extract(data, '$.student_phone') = ?
         AND (
           COALESCE(json_extract(data, '$.reply'), '') != ''
           OR COALESCE(json_extract(data, '$.reply_image_url'), '') != ''
           OR COALESCE(json_extract(data, '$.reply_audio_url'), '') != ''
         )
       ORDER BY COALESCE(json_extract(data, '$.replied_at'), json_extract(data, '$.created_at')) DESC
       LIMIT 8`,
      phone
    );
    const lectureItems = (Array.isArray(student.lecture_notifications) ? student.lecture_notifications : [])
      .map(item => ({
        key: String(item.key || ""),
        kind: "محاضرة جديدة",
        title: String(item.title || "نزلت محاضرة جديدة"),
        preview: String(item.preview || ""),
        href: String(item.href || "/student?section=courses"),
        at: String(item.created_at || "")
      }))
      .filter(item => item.key);
    const forumItems = posts
      .filter(post =>
        String(post.student_phone || "") === String(student.phone || "") &&
        (String(post.reply || "").trim() || post.reply_image_url || post.reply_audio_url)
      )
      .sort((a, b) => String(b.replied_at || b.created_at || "").localeCompare(String(a.replied_at || a.created_at || "")))
      .slice(0, 8)
      .map(post => ({
        key: `forum_${post.id}_${post.replied_at || String(post.reply || "").slice(0, 18)}`,
        kind: "رد المنتدى",
        title: `تم الرد على مشاركتك في ${post.branch || "المنتدى"}`,
        preview: String(post.reply || (post.reply_image_url ? "أرفق فريق الدعم صورة في الرد." : "أرفق فريق الدعم تسجيلاً صوتياً في الرد.")).slice(0, 75),
        href: `/student?section=forum&forum_branch=${encodeURIComponent(post.branch || BRANCHES[0])}`,
        at: String(post.replied_at || post.created_at || "")
      }));
    const supportThreads = await fsQuery(
      safeEnv,
      `SELECT id, data FROM docs
       WHERE col = 'support_threads'
         AND json_extract(data, '$.student_phone') = ?
       ORDER BY json_extract(data, '$.updated_at') DESC
       LIMIT 30`,
      phone
    );
    const supportItems = supportThreads
      .filter(thread => normalizePhone(thread.student_phone) === normalizePhone(student.phone))
      .map(thread => {
        const messages = Array.isArray(thread.messages) ? thread.messages : [];
        const latestReply = messages.slice().reverse().find(message => message.sender === "admin");
        return latestReply ? { thread, message: latestReply } : null;
      })
      .filter(Boolean)
      .sort((a, b) => String(b.message.at || "").localeCompare(String(a.message.at || "")))
      .slice(0, 8)
      .map(({ thread, message }) => ({
        key: `support_${thread.id}_${message.id || message.at || ""}`,
        kind: "الدعم الفني",
        title: `رد جديد من الدعم الفني`,
        preview: String(message.text || (message.image_url ? "أرفق فريق الدعم صورة." : "أرفق فريق الدعم تسجيلاً صوتياً.")).slice(0, 75),
        href: `/student?section=dashboard&open_support=1&support_session_id=${encodeURIComponent(thread.id)}`,
        at: String(message.at || "")
      }));
    const items = [...lectureItems, ...forumItems, ...supportItems]
      .sort((a, b) => String(b.at || "").localeCompare(String(a.at || "")))
      .slice(0, 20);
    return new Response(JSON.stringify({ items }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (path === "/api/support/thread" && req.method === "GET") {
    if (!student && !isStaff) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 401,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    const sid = String(url.searchParams.get("session_id") || "").trim();
    if (!sid) {
      return new Response(JSON.stringify({ messages: [] }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    const thread = await fsGet(safeEnv, "support_threads", sid);
    if (thread && !isStaff && normalizePhone(thread.student_phone) !== normalizePhone(student.phone)) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 403,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    return new Response(JSON.stringify({
      visitor_name: thread?.visitor_name || "",
      messages: Array.isArray(thread?.messages) ? thread.messages : [],
      read_admin_ids: Array.isArray(thread?.read_admin_ids) ? thread.read_admin_ids : []
    }), { headers: { "Content-Type": "application/json" } });
  }

  if (path === "/api/support/mark-read" && req.method === "POST") {
    if (!student && !isStaff) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 401,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    let body = {};
    try { body = await req.json(); } catch {}
    const sid = String(body.session_id || "").trim();
    const incomingIds = Array.isArray(body.read_admin_ids) ? body.read_admin_ids.map(String) : [];
    if (!sid) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const existing = (await fsGet(safeEnv, "support_threads", sid)) || {
      id: sid,
      visitor_name: "",
      student_phone: student ? normalizePhone(student.phone) : "",
      messages: [],
      read_admin_ids: [],
      updated_at: new Date().toISOString()
    };
    if (!isStaff && normalizePhone(existing.student_phone) !== normalizePhone(student.phone)) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 403,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    const merged = Array.from(new Set([
      ...(Array.isArray(existing.read_admin_ids) ? existing.read_admin_ids.map(String) : []),
      ...incomingIds
    ]));
    existing.read_admin_ids = merged;
    await fsSet(safeEnv, "support_threads", sid, existing);
    return new Response(JSON.stringify({ ok: true, read_admin_ids: merged }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (path === "/api/support/send" && req.method === "POST") {
    if (!student) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 401,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    if (Number(req.headers.get("Content-Length") || 0) > MAX_IMAGE_BYTES * 1.5 + 20_000) {
      return new Response(JSON.stringify({ ok: false, message: "حجم الطلب أكبر من المسموح." }), {
        status: 413,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    let body = {};
    try { body = await req.json(); } catch {}
    const sid = String(body.session_id || "").trim();
    const visitorName = String(body.visitor_name || "").trim();
    const studentPhone = normalizePhone(student.phone || "");
    const text = String(body.text || "").trim();
    const imageUrl = String(body.image_url || "").trim();
    const msgId = String(body.msg_id || ("m_" + Date.now()));
    const registerNameOnly = Boolean(body.register_name_only);
    const imageBytes = imageUrl ? imageDataUrlSize(imageUrl) : 0;
    if ((imageUrl && (imageBytes < 0 || imageBytes > MAX_IMAGE_BYTES)) || text.length > 4000) {
      return new Response(JSON.stringify({ ok: false, message: "الصورة غير صالحة أو تجاوزت 4 ميجابايت، أو أن الرسالة أطول من المسموح." }), {
        status: 400,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }

    if (!registerNameOnly && (text || imageUrl)) {
      const nowParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());
      const hour = Number(nowParts.find(p => p.type === "hour")?.value || 0);
      const minute = Number(nowParts.find(p => p.type === "minute")?.value || 0);
      const totalMinutes = hour * 60 + minute;
      if (totalMinutes < 10 * 60 || totalMinutes >= 19 * 60) {
        return new Response(JSON.stringify({
          ok: false,
          outside_hours: true,
          message: "خارج أوقات العمل • احنا خارج اوقات العمل، ارجع من 10 صباحاً إلى 7 مساءً"
        }), {
          status: 423,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    if (!sid) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    if (!registerNameOnly && (text || imageUrl)) {
      if (await incrementRateLimit(safeEnv, `support-send:${studentPhone}`, 5 * 60_000) > 10) {
        return new Response(JSON.stringify({ ok: false, message: "تم تجاوز عدد الرسائل المسموح مؤقتاً. حاول بعد قليل." }), {
          status: 429,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
        });
      }
      if (imageUrl) {
        const quota = await consumeQuota(safeEnv, `student-images:${studentPhone}`, IMAGE_UPLOAD_WINDOW_MS);
        if (quota.count > 3) {
          return new Response(JSON.stringify({ ok: false, message: "وصلت إلى الحد المسموح: 3 صور خلال 20 ساعة." }), {
            status: 429,
            headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
          });
        }
      }
    }

    const existingThread = await fsGet(safeEnv, "support_threads", sid);
    if (existingThread && normalizePhone(existingThread.student_phone) !== studentPhone) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 403,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    const existing = existingThread || {
      id: sid,
      visitor_name: visitorName || "مستخدم",
      student_phone: studentPhone,
      messages: [],
      read_admin_ids: [],
      updated_at: new Date().toISOString()
    };

    if (visitorName) existing.visitor_name = visitorName;
    if (studentPhone) existing.student_phone = studentPhone;
    existing.updated_at = new Date().toISOString();

    if (!registerNameOnly && (text || imageUrl)) {
      const msgs = Array.isArray(existing.messages) ? existing.messages : [];
      msgs.push({
        id: msgId,
        sender: "user",
        sender_name: existing.visitor_name || "مستخدم",
        text,
        image_url: imageUrl,
        at: new Date().toISOString()
      });
      existing.messages = msgs;
    }

    await fsSet(safeEnv, "support_threads", sid, existing);
    return new Response(JSON.stringify({ ok: true, messages: existing.messages || [] }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (path === "/logout") {
    const headers = new Headers();
    headers.append("Set-Cookie", clearCookieHeader("nb_student"));
    headers.append("Set-Cookie", clearCookieHeader("nb_admin"));
    headers.append("Set-Cookie", clearCookieHeader("nb_team"));
    headers.set("Location", "/");
    return new Response(null, { status: 302, headers });
  }

  if (path === "/about") {
    return htmlRes(
      renderLayout("من نحن", settings, student, isStaff, renderAboutStandalonePage(settings))
    );
  }

  if (path === "/privacy") {
    return htmlRes(
      renderLayout("سياسة الخصوصية", settings, student, isStaff, renderPrivacyStandalonePage())
    );
  }

  if (path === "/") {
    if (student) return redirectRes("/student");
    return htmlRes(
      renderLayout("الرئيسية", settings, student, isStaff, renderLandingIntro(settings), {
        showArabicAssistant: Boolean(student && !isStaff)
      })
    );
  }

  if (path === "/team") {
    const teamSec = url.searchParams.get("section") || "forum";
    const notice = url.searchParams.get("notice") || "";
    const error = url.searchParams.get("error") || "";
    const posts = teamSession?.can_forum ? await fsList(safeEnv, "forum_posts") : [];
    const needsStudents = Boolean(teamSession && (teamSession.can_attendance || teamSession.can_edit_students || teamSession.can_reset_student_passwords || teamSession.can_manage_results));
    const lectures = teamSession && (teamSession.can_attendance || teamSession.can_manage_results) ? await fsList(safeEnv, "lectures") : [];
    const exams = teamSession?.can_manage_results ? await fsList(safeEnv, "exams") : [];
    const students = needsStudents ? await fsList(safeEnv, "students") : [];
    const supportThreads = teamSession?.can_support ? await fsList(safeEnv, "support_threads") : [];
    const codes = teamSession?.can_generate_codes ? await fsList(safeEnv, "codes") : [];
    const recitationResults = teamSession?.can_manage_results ? await fsList(safeEnv, "recitation_results") : [];
    return htmlRes(
      renderLayout("بوابة تيم الأدمن", settings, student, isStaff, renderTeamStandalonePage(teamSession, posts, lectures, exams, students, supportThreads, codes, recitationResults, teamSec, error, notice), {
        showSupportWidget: false
      })
    );
  }

  if (path === "/team/login" && req.method === "POST") {
    const clientIp = req.headers.get("CF-Connecting-IP") || "unknown";
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?error=" + encodeURIComponent("تعذر قراءة بيانات النموذج.")); }
    const nameInput = String(fd.get("team_name") || "").trim();
    const phoneInput = normalizePhone(fd.get("team_phone") || "");
    const codeInput = String(fd.get("team_code") || "").trim();
    const ipKey = `team-login:ip:${clientIp}`;
    const phoneKey = `team-login:phone:${phoneInput}`;

    if (!nameInput || !phoneInput || !codeInput) {
      return redirectRes("/team?error=" + encodeURIComponent("يرجى إدخال الاسم ورقم الهاتف والكود."));
    }
    const [ipFailures, phoneFailures] = await Promise.all([
      getRateLimitCount(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
      getRateLimitCount(safeEnv, phoneKey, AUTH_ATTEMPT_WINDOW_MS)
    ]);
    if (Math.max(ipFailures, phoneFailures) >= MAX_AUTH_FAILURES) {
      await recordSecurityEvent(safeEnv, "team_login_locked", "تم حظر محاولة دخول تيم بسبب تكرار الفشل.", clientIp);
      return redirectRes("/team?error=" + encodeURIComponent("تم إيقاف محاولات دخول التيم مؤقتاً بعد 5 محاولات فاشلة."));
    }

    const members = await fsList(safeEnv, "team_members");
    const matched = members.find(m =>
      String(m.name || "").trim() === nameInput &&
      normalizePhone(m.phone || "") === phoneInput &&
      String(m.code || "").trim() === codeInput
    );

    if (!matched) {
      const failures = await Promise.all([
        incrementRateLimit(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
        incrementRateLimit(safeEnv, phoneKey, AUTH_ATTEMPT_WINDOW_MS)
      ]);
      await recordSecurityEvent(safeEnv, "team_login_failed", "فشل تسجيل دخول عضو تيم.", clientIp);
      return redirectRes("/team?error=" + encodeURIComponent(
        Math.max(...failures) >= MAX_AUTH_FAILURES
          ? "تم إيقاف محاولات دخول التيم مؤقتاً بعد 5 محاولات فاشلة."
          : "بيانات عضو التيم غير صحيحة."
      ));
    }

    const newSid = "t_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    matched.active_session_id = newSid;
    await fsSet(safeEnv, "team_members", matched.id, matched);
    await clearRateLimits(safeEnv, [ipKey, phoneKey]);

    const token = await makeToken({
      role: "team",
      team_id: matched.id,
      team_name: matched.name,
      team_phone: matched.phone,
      sid: newSid
    }, secret);
    return redirectRes("/team?section=forum", { "Set-Cookie": setCookieHeader("nb_team", token) });
  }

  if (path === "/team/generate-codes" && req.method === "POST") {
    if (!teamSession || !teamSession.can_generate_codes) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const type = String(fd.get("code_type") || "center");
    const branch = String(fd.get("branch") || BRANCHES[0]);
    if (!["center", "branch"].includes(type) || (type === "branch" && !BRANCHES.includes(branch))) {
      return redirectRes("/team?section=codes&error=" + encodeURIComponent("نوع الكود أو الفرع غير صالح."));
    }
    const count = Math.min(50, Math.max(1, Number(fd.get("count") || 1)));
    let centerCodes = [];
    if (type === "center") {
      const [existingCodes, students] = await Promise.all([
        fsList(safeEnv, "codes"),
        fsList(safeEnv, "students")
      ]);
      const usedCodes = new Set([
        ...existingCodes.filter(item => item.type === "center").map(item => normalizeCenterCode(item.code)),
        ...students.map(item => normalizeCenterCode(item.center_code))
      ].filter(Boolean));
      try {
        for (let i = 0; i < count; i++) centerCodes.push(generateCenterCodeMY(usedCodes));
      } catch {
        return redirectRes("/team?section=codes&error=" + encodeURIComponent("نفدت أكواد السنتر المتاحة بصيغة MY وثلاثة أرقام."));
      }
    }
    for (let i = 0; i < count; i++) {
      const codeStr = type === "center"
        ? centerCodes[i]
        : ("BR-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      const id = `${codeStr}_${Date.now()}_${i}`;
      await fsSet(safeEnv, "codes", id, {
        code: codeStr,
        type,
        branch: type === "center" ? "ALL" : branch,
        used: false,
        used_by: "",
        created_by: teamSession.team_name,
        created_at: new Date().toISOString()
      });
    }
    return redirectRes("/team?section=codes&notice=" + encodeURIComponent(`تم توليد ${count} كود بنجاح.`));
  }

  if (path === "/team/reply-forum" && req.method === "POST") {
    if (!teamSession?.can_forum) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?error=" + encodeURIComponent("تعذر قراءة الرد.")); }
    const postId = String(fd.get("post_id") || "");
    const reply = String(fd.get("reply") || "").trim();
    const replyImage = String(fd.get("reply_image_url") || "").trim();
    const replyAudio = String(fd.get("reply_audio_url") || "").trim();
    const removeReplyImage = String(fd.get("remove_reply_image") || "") === "yes";
    const removeReplyAudio = String(fd.get("remove_reply_audio") || "") === "yes";
    if (replyImage && (!/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(replyImage) || replyImage.length > 650_000)) {
      return redirectRes("/team?section=forum&error=" + encodeURIComponent("صورة الرد غير صالحة أو حجمها كبير."));
    }
    if (replyAudio && (!/^data:audio\/[a-z0-9.+-]+(?:;[a-z0-9=.+_-]+)*;base64,[A-Za-z0-9+/=]+$/i.test(replyAudio) || replyAudio.length > 1_000_000)) {
      return redirectRes("/team?section=forum&error=" + encodeURIComponent("التسجيل الصوتي غير صالح أو حجمه كبير."));
    }
    const post = await fsGet(safeEnv, "forum_posts", postId);
    if (!post) return redirectRes("/team?section=forum&error=" + encodeURIComponent("رسالة المنتدى غير موجودة."));
    if (reply || replyImage || replyAudio || removeReplyImage || removeReplyAudio) {
      post.reply = reply;
      if (removeReplyImage) post.reply_image_url = "";
      if (removeReplyAudio) post.reply_audio_url = "";
      if (replyImage) post.reply_image_url = replyImage;
      if (replyAudio) post.reply_audio_url = replyAudio;
      post.replied_by = String(teamSession.team_name || "تيم الدعم");
      post.replied_at = new Date().toISOString();
      if (!await fsSet(safeEnv, "forum_posts", postId, post)) {
        return redirectRes("/team?section=forum&error=" + encodeURIComponent("تعذر حفظ الرد أو المرفقات."));
      }
    } else if (!reply && !replyImage && !replyAudio) {
      return redirectRes("/team?section=forum&error=" + encodeURIComponent("اكتب الرد أو أرفق صورة أو تسجيلاً صوتياً."));
    }
    return redirectRes("/team?section=forum&notice=" + encodeURIComponent("تم حفظ الرد في المنتدى."));
  }

  if (path === "/team/update-student" && req.method === "POST") {
    if (!teamSession || !teamSession.can_edit_students) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("تعذر قراءة بيانات الطالب.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const student = phone ? await fsGet(safeEnv, "students", phone) : null;
    if (!student) return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("الطالب غير موجود."));
    const fullName = String(fd.get("full_name") || "").trim();
    const grade = String(fd.get("grade") || "").trim();
    const track = String(fd.get("track") || "").trim();
    if (!fullName || !grade || !track) {
      return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("الاسم والصف والشعبة حقول إلزامية."));
    }
    const parentPhone = normalizePhone(fd.get("parent_phone") || "");
    if (parentPhone && (!isValidEgyptianPhone(parentPhone) || parentPhone === phone)) {
      return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("أدخل رقم هاتف ولي أمر مصرياً صحيحاً ومختلفاً عن رقم الطالب."));
    }
    student.full_name = fullName;
    student.grade = grade;
    student.track = track;
    student.parent_phone = parentPhone;
    student.governorate = String(fd.get("governorate") || "").trim();
    if (!await fsSet(safeEnv, "students", phone, student)) {
      return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("تعذر حفظ تعديلات الطالب."));
    }
    return redirectRes("/team?section=student_edit&notice=" + encodeURIComponent(`تم حفظ بيانات الطالب ${fullName}.`));
  }

  if (path === "/team/reset-student-password" && req.method === "POST") {
    if (!teamSession || !teamSession.can_reset_student_passwords) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("تعذر قراءة بيانات إعادة التعيين.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const password = String(fd.get("new_password") || "");
    const confirmPassword = String(fd.get("confirm_password") || "");
    if (password.length < 8 || password.length > 128) {
      return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("كلمة المرور الجديدة يجب أن تكون من 8 إلى 128 حرفاً."));
    }
    if (password !== confirmPassword) {
      return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("تأكيد كلمة المرور غير مطابق."));
    }
    const student = phone ? await fsGet(safeEnv, "students", phone) : null;
    if (!student) return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("الطالب غير موجود."));
    student.password_hash = await hashPassword(password);
    delete student.password_plain;
    student.active_session_id = "";
    student.last_activity_at = "";
    if (!await fsSet(safeEnv, "students", phone, student)) {
      return redirectRes("/team?section=student_edit&error=" + encodeURIComponent("تعذر تعيين كلمة المرور الجديدة."));
    }
    return redirectRes("/team?section=student_edit&notice=" + encodeURIComponent(`تم تعيين كلمة مرور جديدة للطالب ${student.full_name || phone} وإنهاء جلسته الحالية.`));
  }

  if (path === "/team/support-reply" && req.method === "POST") {
    if (!teamSession?.can_support) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?section=support&error=" + encodeURIComponent("تعذر قراءة رد الدعم.")); }
    const sid = String(fd.get("session_id") || "").trim();
    const replyText = String(fd.get("reply_text") || "").trim();
    const imageUrl = String(fd.get("image_url") || "").trim();
    const audioUrl = String(fd.get("audio_url") || "").trim();
    if ((!replyText && !imageUrl && !audioUrl) ||
      (imageUrl && (!/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(imageUrl) || imageUrl.length > 650_000)) ||
      (audioUrl && (!/^data:audio\/[a-z0-9.+-]+(?:;[a-z0-9=.+_-]+)*;base64,[A-Za-z0-9+/=]+$/i.test(audioUrl) || audioUrl.length > 1_000_000))) {
      return redirectRes("/team?section=support&error=" + encodeURIComponent("الرد فارغ أو أن الصورة/التسجيل غير صالح أو حجمه كبير."));
    }
    const thread = sid ? await fsGet(safeEnv, "support_threads", sid) : null;
    if (!thread) return redirectRes("/team?section=support&error=" + encodeURIComponent("محادثة الدعم غير موجودة."));
    const messages = Array.isArray(thread.messages) ? thread.messages : [];
    messages.push({
      id: "team_" + Date.now(),
      sender: "admin",
      sender_name: teamSession.team_name || "تيم الدعم",
      text: replyText,
      image_url: imageUrl,
      audio_url: audioUrl,
      at: new Date().toISOString()
    });
    thread.messages = messages;
    thread.updated_at = new Date().toISOString();
    if (!await fsSet(safeEnv, "support_threads", sid, thread)) {
      return redirectRes("/team?section=support&error=" + encodeURIComponent("تعذر حفظ رد الدعم الفني."));
    }
    return redirectRes("/team?section=support&notice=" + encodeURIComponent("تم إرسال الرد للطالب."));
  }

  if (path === "/team/delete-forum" && req.method === "POST") {
    if (!teamSession?.can_forum) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const postId = String(fd.get("post_id") || "");
    if (postId) await fsDelete(safeEnv, "forum_posts", postId);
    return redirectRes("/team?section=forum&notice=" + encodeURIComponent("تم حذف الرسالة من المنتدى."));
  }

  if (path === "/team/confirm-absence-code" && req.method === "POST") {
    if (!teamSession?.can_attendance) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?section=absence&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const lecId = String(fd.get("lecture_id") || "").trim();
    const rawCode = String(fd.get("center_code") || "").trim();
    const normCode = normalizeCenterCode(rawCode);

    if (!lecId || !isValidCenterCode(normCode)) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("يرجى اختيار المحاضرة وإدخال الكود."));
    }

    const lec = await fsGet(safeEnv, "lectures", lecId);
    if (!lec) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("المحاضرة غير موجودة."));
    }
    const allStudents = await fsList(safeEnv, "students");
    const matchedStudent = allStudents.find(s =>
      Boolean(s.is_center_student || s.center_code) &&
      String(s.center_code || "").trim().toUpperCase() === normCode
    );
    if (!matchedStudent) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("كود طالب السنتر غير موجود."));
    }
    const selectedGrade = String(fd.get("grade") || "").trim();
    if ((selectedGrade && String(matchedStudent.grade || "") !== selectedGrade) ||
      (lec.grade && String(matchedStudent.grade || "") !== String(lec.grade))) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("الطالب أو الحصة لا يطابق الصف المختار."));
    }

    const codes = Array.isArray(lec.attended_codes) ? lec.attended_codes.map(c => String(c || "").trim().toUpperCase()) : [];
    if (!codes.includes(normCode)) {
      codes.push(normCode);
    }
    lec.requires_attendance = true;
    lec.attended_codes = codes;
    if (!await fsSet(safeEnv, "lectures", lecId, lec)) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("تعذر حفظ الحضور وفتح الحصة."));
    }

    const unlockedList = Array.isArray(matchedStudent.unlocked_lectures) ? matchedStudent.unlocked_lectures.map(String) : [];
    if (!unlockedList.includes(lecId)) unlockedList.push(lecId);
    const lockedList = Array.isArray(matchedStudent.locked_lectures) ? matchedStudent.locked_lectures.map(String).filter(id => id !== lecId) : [];
    matchedStudent.unlocked_lectures = unlockedList;
    matchedStudent.locked_lectures = lockedList;
    if (!await fsSet(safeEnv, "students", matchedStudent.id, matchedStudent)) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("تم تسجيل الحضور لكن تعذر تحديث ملف الطالب؛ أعد المحاولة."));
    }

    const stInfoText = matchedStudent ? ` (${matchedStudent.full_name})` : "";
    return redirectRes("/team?section=absence&notice=" + encodeURIComponent(`تم تأكيد الكود ${normCode}${stInfoText} وفتح المحاضرة له.`));
  }

  if (path === "/team/save-recitation-result" && req.method === "POST") {
    if (!teamSession?.can_manage_results) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?section=results&error=" + encodeURIComponent("تعذر قراءة بيانات النتيجة.")); }
    const resultType = String(fd.get("result_type") || "");
    const assessmentValue = String(fd.get("assessment_id") || "").trim();
    const studentCode = normalizeCenterCode(fd.get("student_code") || "");
    const studentGrade = String(fd.get("student_grade") || "").trim();
    const scoreText = String(fd.get("score") || "").trim();
    const score = Number(scoreText);
    const assessmentTitleInput = String(fd.get("assessment_title") || "").trim();
    const [assessmentType, assessmentId] = assessmentValue.split(":", 2);
    if (!["assessment", "comprehensive"].includes(resultType) ||
      (resultType === "assessment" && (!["exam", "lecture"].includes(assessmentType) || !assessmentId)) ||
      (resultType === "comprehensive" && (!assessmentTitleInput || assessmentTitleInput.length > 100)) ||
      !isValidCenterCode(studentCode) || !GRADES.includes(studentGrade) ||
      !scoreText || !Number.isFinite(score) || score < 0 || score > 20) {
      return redirectRes("/team?section=results&error=" + encodeURIComponent("راجع الصف وكود الطالب والامتحان والدرجة من 0 إلى 20."));
    }
    const [lecture, exam, students] = await Promise.all([
      resultType === "assessment" && assessmentType === "lecture" ? fsGet(safeEnv, "lectures", assessmentId) : Promise.resolve(null),
      resultType === "assessment" && assessmentType === "exam" ? fsGet(safeEnv, "exams", assessmentId) : Promise.resolve(null),
      fsList(safeEnv, "students")
    ]);
    const linkedLecture = exam?.lecture_id ? await fsGet(safeEnv, "lectures", String(exam.lecture_id)) : null;
    const targetLecture = lecture || linkedLecture;
    const assessmentTitle = resultType === "comprehensive"
      ? assessmentTitleInput
      : String(exam?.title || lecture?.title || "");
    const targetExists = resultType === "comprehensive" || Boolean(exam || lecture);
    const matchedStudent = students.find(item =>
      Boolean(item.is_center_student || item.center_code) &&
      String(item.center_code || "").trim().toUpperCase() === studentCode
    );
    if (!targetExists || !matchedStudent) {
      return redirectRes("/team?section=results&error=" + encodeURIComponent("الامتحان أو الحصة أو كود طالب السنتر غير موجود."));
    }
    if (String(matchedStudent.grade || "") !== studentGrade ||
      (targetLecture?.grade && String(targetLecture.grade) !== studentGrade)) {
      return redirectRes("/team?section=results&error=" + encodeURIComponent("الطالب أو الحصة لا يطابق الصف المختار."));
    }
    const studentPhone = normalizePhone(matchedStudent.phone);
    const resultId = resultType === "comprehensive"
      ? `comprehensive_${studentPhone}_${(await sha256(assessmentTitle.toLowerCase())).slice(0, 20)}`
      : assessmentType === "exam"
        ? `exam_${assessmentId}_${studentPhone}`
        : `${assessmentId}_${studentPhone}`;
    const saved = await fsSet(safeEnv, "recitation_results", resultId, {
      student_phone: studentPhone,
      student_code: studentCode,
      student_name: String(matchedStudent.full_name || ""),
      student_grade: studentGrade,
      result_type: resultType === "comprehensive" ? "comprehensive" : assessmentType,
      assessment_id: resultType === "assessment" ? assessmentId : "",
      assessment_title: assessmentTitle,
      lecture_id: String(targetLecture?.id || ""),
      lecture_title: String(targetLecture?.title || ""),
      score,
      total: 20,
      updated_by: String(teamSession.team_name || "التيم"),
      updated_at: new Date().toISOString()
    });
    if (!saved) {
      return redirectRes("/team?section=results&error=" + encodeURIComponent("تعذر حفظ نتيجة التسميع."));
    }
    return redirectRes("/team?section=results&notice=" + encodeURIComponent(`تم حفظ الدرجة ${score} من 20 للطالب ${matchedStudent.full_name} في ${assessmentTitle}.`));
  }

  if (path === "/team/revoke-student-lecture" && req.method === "POST") {
    if (!teamSession?.can_attendance) return redirectRes("/team");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/team?section=absence&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const phone = normalizePhone(fd.get("student_phone") || "");
    const lecId = String(fd.get("lecture_id") || "").trim();
    if (!phone || !lecId) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("اختر الطالب والمحاضرة."));
    }

    const st = await fsGet(safeEnv, "students", phone);
    if (!st) {
      return redirectRes("/team?section=absence&error=" + encodeURIComponent("الطالب غير موجود."));
    }

    const unlockedList = Array.isArray(st.unlocked_lectures) ? st.unlocked_lectures.map(String).filter(id => id !== lecId) : [];
    const lockedList = Array.isArray(st.locked_lectures) ? st.locked_lectures.map(String) : [];
    if (!lockedList.includes(lecId)) lockedList.push(lecId);

    st.unlocked_lectures = unlockedList;
    st.locked_lectures = lockedList;
    await fsSet(safeEnv, "students", phone, st);

    const lec = await fsGet(safeEnv, "lectures", lecId);
    if (lec && st.center_code) {
      const stCodeUp = String(st.center_code).trim().toUpperCase();
      lec.attended_codes = (Array.isArray(lec.attended_codes) ? lec.attended_codes : [])
        .map(c => String(c || "").trim().toUpperCase())
        .filter(c => c !== stCodeUp);
      await fsSet(safeEnv, "lectures", lecId, lec);
    }

    return redirectRes("/team?section=absence&notice=" + encodeURIComponent(`تم إلغاء المحاضرة عن الطالب ${st.full_name} وقفلها عليه.`));
  }

  if (path === "/student") {
    if (student && url.searchParams.has("tab")) {
      return redirectRes("/student");
    }
    if (student) {
      const section = url.searchParams.get("section") || "dashboard";
      const branch = url.searchParams.get("branch") || "";
      const forumBranch = url.searchParams.get("forum_branch") || BRANCHES[0];
      const lectureId = url.searchParams.get("lecture_id") || "";
      const examId = url.searchParams.get("exam_id") || "";
      const error = url.searchParams.get("error") || "";
      const notice = url.searchParams.get("notice") || "";
      const lectures = await fsList(safeEnv, "lectures");
      const exams = await fsList(safeEnv, "exams");
      const studentLectures = sortLectures(lectures.filter(lecture =>
        lectureMatchesStudentGroup(lecture, student)
      ));
      const studentLectureIds = new Set(studentLectures.map(lecture => String(lecture.id)));
      const studentExams = exams.filter(exam =>
        examMatchesStudentGroup(exam, student) &&
        (!exam.lecture_id || studentLectureIds.has(String(exam.lecture_id)))
      );
      const submissions = await fsList(safeEnv, "submissions");
      const drafts = await fsList(safeEnv, "exam_drafts");
      const watched = await fsList(safeEnv, "watched");
      const discounts = await fsList(safeEnv, "discounts");
      const forumPosts = await fsList(safeEnv, "forum_posts");
      const recitationResults = (await fsList(safeEnv, "recitation_results"))
        .filter(result => String(result.student_phone || "") === String(student.phone || ""));

      const myPosts = forumPosts.filter(p => String(p.student_phone || "") === String(student.phone || ""));
      const studentMetrics = computeStudentMetrics(student, studentLectures, studentExams, submissions, watched);
      const academicUnreadItems = myPosts
        .filter(p => (p.reply && String(p.reply).trim()) || p.reply_image_url || p.reply_audio_url)
        .slice(0, 8)
        .map(p => ({
          key: `forum_${p.id}_${String(p.replied_at || p.reply || p.reply_image_url || p.reply_audio_url).slice(0, 30)}`,
          kind: "رد المنتدى",
          title: `تم الرد على مشاركتك في ${p.branch || "المنتدى"}`,
          preview: String(p.reply || (p.reply_image_url ? "أرفق فريق الدعم صورة في الرد." : "أرفق فريق الدعم تسجيلاً صوتياً في الرد.")).slice(0, 75),
          href: `/student?section=forum&forum_branch=${encodeURIComponent(p.branch || BRANCHES[0])}`
        }));
      const isCenterStudent = Boolean(student.is_center_student || student.center_code);
      const studentBranches = isCenterStudent
        ? BRANCHES
        : (Array.isArray(student.branches) ? student.branches.map(String) : []);
      const lectureNotifications = Array.isArray(student.lecture_notifications)
        ? student.lecture_notifications.filter(item => {
            const previewMatch = String(item.preview || "").match(/^الفرع: (.*?) • الصف: (.*)$/);
            const targetBranch = String(item.branch || previewMatch?.[1] || "");
            const targetGrade = String(item.grade || previewMatch?.[2] || "");
            return targetGrade === String(student.grade || "") &&
              studentBranches.includes(targetBranch) &&
              (!item.track || String(item.track) === String(student.track || ""));
          }).map(item => ({
            key: String(item.key || `lecture_${item.title || ""}`),
            kind: "محاضرة جديدة",
            title: String(item.title || "نزلت محاضرة جديدة"),
            preview: String(item.preview || ""),
            href: String(item.href || "/student?section=courses")
          }))
        : [];
      academicUnreadItems.unshift(...lectureNotifications);

      const solvedExamIds = new Set(
        submissions
          .filter(s => String(s.student_phone || "") === String(student.phone || ""))
          .map(s => String(s.exam_id || ""))
      );
      const pendingExam = studentExams.find(ex => ex && !solvedExamIds.has(String(ex.id)));
      const aiExamReminder = pendingExam ? {
        id: String(pendingExam.id),
        title: String(pendingExam.title || "امتحان جديد"),
        href: `/student?section=solve-exam&exam_id=${encodeURIComponent(pendingExam.id)}`
      } : null;

      const myDrafts = drafts.filter(d => String(d.student_phone || "") === String(student.phone || ""));
      const body = renderStudentDash(settings, student, {
        section, branch, forumBranch, lectureId, examId, error, notice,
        lectures: studentLectures, exams: studentExams, submissions, drafts: myDrafts, watched, discounts, forumPosts, recitationResults
      });
      return htmlRes(
        renderLayout("بوابة الطالب", settings, student, isStaff, body, {
          academicUnreadCount: academicUnreadItems.length,
          academicUnreadItems,
          aiExamReminder,
          showSupportWidget: true,
          showArabicAssistant: true,
          showGlobalNotice: true
        })
      );
    }

    const tab = url.searchParams.get("tab") || "login";
    const step = Number(url.searchParams.get("step") || "1");
    const draft = {
      first_name: url.searchParams.get("first_name") || "",
      second_name: url.searchParams.get("second_name") || "",
      third_name: url.searchParams.get("third_name") || "",
      fourth_name: url.searchParams.get("fourth_name") || "",
      phone: url.searchParams.get("phone") || ""
    };
    const error = url.searchParams.get("error") || "";
    const notice = url.searchParams.get("notice") || "";
    return htmlRes(renderLayout("بوابة الطالب", settings, student, isStaff, renderStudentAuth(settings, tab, step, draft, error, notice)));
  }

  if (path === "/student/register" && req.method === "POST") {
    const clientIp = req.headers.get("CF-Connecting-IP") || "unknown";
    if (await incrementRateLimit(safeEnv, `register:${clientIp}`, 15 * 60_000) > 6) {
      return redirectRes("/student?tab=register&error=" + encodeURIComponent("محاولات التسجيل كثيرة. حاول بعد 15 دقيقة."));
    }
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/student?tab=register&step=1&error=" + encodeURIComponent("تعذر قراءة بيانات التسجيل.")); }
    const fullName = String(fd.get("full_name") || "").trim();
    const phone = normalizePhone(fd.get("phone") || "");
    const grade = String(fd.get("grade") || GRADES[0]).trim();
    const track = String(fd.get("track") || TRACKS[0]).trim();
    const parentPhone = normalizePhone(fd.get("parent_phone") || "");
    const governorate = String(fd.get("governorate") || EGYPT_GOVERNORATES[0]).trim();
    const password = String(fd.get("password") || "");

    if (!fullName || !phone || !parentPhone || !password) {
      return redirectRes("/student?tab=register&step=1&error=" + encodeURIComponent("يرجى إكمال جميع الحقول المطلوبة."));
    }
    if (!isValidEgyptianPhone(phone) || !isValidEgyptianPhone(parentPhone)) {
      return redirectRes("/student?tab=register&step=2&phone=" + encodeURIComponent(phone) + "&error=" + encodeURIComponent("أدخل رقمَي هاتف مصريين صحيحين يبدأ كل منهما بـ 010 أو 011 أو 012 أو 015."));
    }
    if (password.length < 8) {
      return redirectRes("/student?tab=register&step=2&phone=" + encodeURIComponent(phone) + "&error=" + encodeURIComponent("كلمة السر يجب ألا تقل عن 8 أحرف."));
    }
    if (parentPhone === phone) {
      return redirectRes("/student?tab=register&step=2&phone=" + encodeURIComponent(phone) + "&error=" + encodeURIComponent("يجب أن يكون رقم هاتف ولي الأمر مختلفاً عن رقم هاتف الطالب."));
    }
    const existing = await fsGet(safeEnv, "students", phone);
    if (existing) {
      return redirectRes("/student?tab=login&error=" + encodeURIComponent("رقم الهاتف مسجل بالفعل، سجل الدخول."));
    }
    const newSid = "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    const studentDoc = {
      full_name: fullName,
      phone,
      grade,
      track,
      parent_phone: parentPhone,
      governorate,
      password_hash: await hashPassword(password),
      branches: [],
      is_center_student: false,
      center_code: "",
      unlocked_lectures: [],
      locked_lectures: [],
      active_session_id: newSid,
      last_activity_at: new Date().toISOString()
    };
    await fsSet(safeEnv, "students", phone, studentDoc);
    const token = await makeToken({ phone, sid: newSid }, secret);
    return redirectRes("/student?welcome=1", { "Set-Cookie": setCookieHeader("nb_student", token) });
  }

  if (path === "/student/login" && req.method === "POST") {
    const clientIp = req.headers.get("CF-Connecting-IP") || "unknown";
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/student?tab=login&error=" + encodeURIComponent("تعذر قراءة بيانات الدخول.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const password = String(fd.get("password") || "");
    const ipKey = `student-login:ip:${clientIp}`;
    const phoneKey = `student-login:phone:${phone}`;
    const [ipFailures, phoneFailures] = await Promise.all([
      getRateLimitCount(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
      getRateLimitCount(safeEnv, phoneKey, AUTH_ATTEMPT_WINDOW_MS)
    ]);
    if (Math.max(ipFailures, phoneFailures) >= MAX_AUTH_FAILURES) {
      await recordSecurityEvent(safeEnv, "student_login_locked", "تم حظر محاولة دخول بسبب تكرار الفشل.", clientIp);
      return redirectRes("/student?tab=login&error=" + encodeURIComponent("تم إيقاف محاولات الدخول مؤقتاً بعد 5 محاولات فاشلة. حاول بعد 20 دقيقة."));
    }
    const st = await fsGet(safeEnv, "students", phone);
    const validPwd = st
      ? await verifyPassword(password, st.password_hash, st.password_plain)
      : false;
    if (!validPwd) {
      const failures = await Promise.all([
        incrementRateLimit(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
        incrementRateLimit(safeEnv, phoneKey, AUTH_ATTEMPT_WINDOW_MS)
      ]);
      await recordSecurityEvent(
        safeEnv,
        "student_login_failed",
        `فشل دخول لحساب هاتف ينتهي بـ ${phone.slice(-4) || "غير معروف"}.`,
        clientIp
      );
      const limitReached = Math.max(...failures) >= MAX_AUTH_FAILURES;
      return redirectRes("/student?tab=login&error=" + encodeURIComponent(
        limitReached
          ? "تم إيقاف محاولات الدخول مؤقتاً بعد 5 محاولات فاشلة. حاول بعد 20 دقيقة."
          : "رقم الهاتف أو كلمة السر غير صحيحة."
      ));
    }
    if (st.password_plain || !String(st.password_hash || "").startsWith("pbkdf2$")) {
      st.password_hash = await hashPassword(password);
      delete st.password_plain;
    }
    const newSid = "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    st.active_session_id = newSid;
    st.last_activity_at = new Date().toISOString();
    await fsSet(safeEnv, "students", phone, st);
    await clearRateLimits(safeEnv, [ipKey, phoneKey]);

    const token = await makeToken({ phone, sid: newSid }, secret);
    return redirectRes("/student?welcome=1", { "Set-Cookie": setCookieHeader("nb_student", token) });
  }

  if (path === "/student/center-login" && req.method === "POST") {
    const clientIp = req.headers.get("CF-Connecting-IP") || "unknown";
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/student?tab=center&error=" + encodeURIComponent("تعذر قراءة بيانات الكود.")); }
    const centerCode = normalizeCenterCode(fd.get("center_code") || "");
    const name = String(fd.get("name") || "").trim();
    const phone = normalizePhone(fd.get("phone") || "");
    const grade = String(fd.get("grade") || GRADES[0]).trim();
    const track = String(fd.get("track") || TRACKS[0]).trim();
    const parentPhone = normalizePhone(fd.get("parent_phone") || "");
    const centerName = String(fd.get("center_name") || "").trim();
    const password = String(fd.get("password") || "");

    if (!centerCode || !name || !phone || !parentPhone || !centerName || !password) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("يرجى إدخال كود السنتر والاسم والهاتف وولي الأمر واسم السنتر وكلمة السر."));
    }
    if (!isValidCenterCode(centerCode)) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("كود السنتر الجديد يجب أن يكون MY متبوعاً بثلاثة أرقام."));
    }
    if (!isValidEgyptianPhone(phone) || !isValidEgyptianPhone(parentPhone)) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("أدخل رقمَي هاتف مصريين صحيحين يبدأ كل منهما بـ 010 أو 011 أو 012 أو 015."));
    }
    if (password.length < 8) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("كلمة السر يجب ألا تقل عن 8 أحرف."));
    }
    if (parentPhone === phone) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("رقم ولي الأمر يجب أن يختلف عن رقم الطالب."));
    }
    const ipKey = `center-login:ip:${clientIp}`;
    const phoneKey = `center-login:phone:${phone}`;
    const [ipFailures, phoneFailures] = await Promise.all([
      getRateLimitCount(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
      getRateLimitCount(safeEnv, phoneKey, AUTH_ATTEMPT_WINDOW_MS)
    ]);
    if (Math.max(ipFailures, phoneFailures) >= MAX_AUTH_FAILURES) {
      await recordSecurityEvent(safeEnv, "center_code_locked", "تم حظر محاولة استخدام كود سنتر بعد تكرار الفشل.", clientIp);
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("تم إيقاف محاولات كود السنتر مؤقتاً بعد 5 محاولات فاشلة."));
    }

    const codes = await fsList(safeEnv, "codes");
    const matchedCode = codes.find(c =>
      c.type === "center" &&
      String(c.code || "").trim().toUpperCase() === centerCode &&
      !c.used
    );
    if (!matchedCode) {
      const failures = await Promise.all([
        incrementRateLimit(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
        incrementRateLimit(safeEnv, phoneKey, AUTH_ATTEMPT_WINDOW_MS)
      ]);
      await recordSecurityEvent(safeEnv, "center_code_failed", "فشل تفعيل كود سنتر.", clientIp);
      return redirectRes("/student?tab=center&error=" + encodeURIComponent(
        Math.max(...failures) >= MAX_AUTH_FAILURES
          ? "تم إيقاف محاولات كود السنتر مؤقتاً بعد 5 محاولات فاشلة."
          : "كود السنتر غير صحيح أو تم استخدامه من قبل."
      ));
    }

    const existing = await fsGet(safeEnv, "students", phone);
    if (existing) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("رقم الهاتف مسجل بالفعل. سجل الدخول ثم فعّل كود السنتر من صفحة التفعيل."));
    }
    if (!await consumeOneTimeCode(safeEnv, "codes", matchedCode.id, phone)) {
      return redirectRes("/student?tab=center&error=" + encodeURIComponent("كود السنتر غير صحيح أو تم استخدامه من قبل."));
    }

    const newSid = "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    const stDoc = {
      full_name: name,
      phone,
      grade,
      track,
      parent_phone: parentPhone,
      center_name: centerName,
      password_hash: await hashPassword(password),
      branches: [...BRANCHES],
      is_center_student: true,
      center_code: centerCode,
      unlocked_lectures: [],
      locked_lectures: [],
      active_session_id: newSid,
      last_activity_at: new Date().toISOString()
    };
    await fsSet(safeEnv, "students", phone, stDoc);
    await clearRateLimits(safeEnv, [ipKey, phoneKey]);

    const token = await makeToken({ phone, sid: newSid }, secret);
    return redirectRes("/student?welcome=1", { "Set-Cookie": setCookieHeader("nb_student", token) });
  }

  if (path === "/student/reset-password" && req.method === "POST") {
    return redirectRes("/student?tab=forgot&error=" + encodeURIComponent("الاستعادة الذاتية موقوفة مؤقتاً. تواصل مع الإدارة لإعادة التعيين."));
  }

  if (path === "/student/redeem-code" && req.method === "POST") {
    if (!student) return redirectRes("/student?tab=login");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/student?section=codes&error=" + encodeURIComponent("تعذر قراءة الكود.")); }
    const codeVal = String(fd.get("code") || "").trim().toUpperCase();
    const codes = await fsList(safeEnv, "codes");
    const found = codes.find(c => String(c.code || "").toUpperCase() === codeVal && !c.used);
    if (!found) {
      return redirectRes("/student?section=codes&error=" + encodeURIComponent("الكود غير صحيح أو مستخدم من قبل."));
    }
    if (!await consumeOneTimeCode(safeEnv, "codes", found.id, student.phone)) {
      return redirectRes("/student?section=codes&error=" + encodeURIComponent("الكود غير صحيح أو مستخدم من قبل."));
    }

    const setB = new Set(student.branches || []);
    let activatedBranch = "";
    if (found.type === "center") {
      BRANCHES.forEach(b => setB.add(b));
      student.is_center_student = true;
      student.center_code = normalizeCenterCode(found.code);
    } else if (found.branch) {
      setB.add(found.branch);
      activatedBranch = found.branch;
    }
    student.branches = Array.from(setB);
    await fsSet(safeEnv, "students", student.phone, student);

    if (found.type === "center") {
      return redirectRes("/student?section=courses&notice=" + encodeURIComponent("تم تفعيل كود السنتر وفتح جميع الفروع والمنتدى والمساعد الذكي."));
    }
    if (activatedBranch) {
      return redirectRes(`/student?section=branch&branch=${encodeURIComponent(activatedBranch)}&notice=${encodeURIComponent("تم تفعيل الفرع وفتح المنتديات والمساعد الذكي.")}`);
    }
    return redirectRes("/student?section=courses&notice=" + encodeURIComponent("تم تفعيل الكود بنجاح!"));
  }

  if (path === "/student/consume-discount" && req.method === "POST") {
    if (!student) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
      });
    }
    let body = {};
    try { body = await req.json(); } catch {}
    const codeUpper = String(body.code || "").trim().toUpperCase();
    const discounts = await fsList(safeEnv, "discounts");
    const matched = discounts.find(d => String(d.code || "").trim().toUpperCase() === codeUpper && !d.used);
    if (matched && await consumeOneTimeCode(safeEnv, "discounts", matched.id, student.phone)) {
      return new Response(JSON.stringify({ ok: true, amount: Number(matched.amount || 0) }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({ ok: false }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (path === "/student/forum-post" && req.method === "POST") {
    if (!student) return redirectRes("/student?tab=login");
    if (Number(req.headers.get("Content-Length") || 0) > MAX_IMAGE_BYTES * 3 + 20_000) {
      return redirectRes("/student?section=forum&error=" + encodeURIComponent("حجم الطلب أكبر من المسموح."));
    }
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/student?section=forum&error=" + encodeURIComponent("تعذر قراءة المشاركة.")); }
    const branch = String(fd.get("branch") || BRANCHES[0]).trim();
    const isCenterSubscriber = Boolean(student.is_center_student || student.center_code || student.center_name);
    const subscribedBranches = isCenterSubscriber
      ? [...BRANCHES]
      : (Array.isArray(student.branches) ? student.branches.map(String).filter(Boolean) : []);
    if (!subscribedBranches.includes(branch)) {
      return redirectRes(`/student?section=forum&error=${encodeURIComponent("لا يمكنك النشر في فرع غير مشترك به.")}`);
    }
    const message = String(fd.get("message") || "").trim();
    const imageUrl = String(fd.get("image_url") || "").trim();
    if (!message && !imageUrl) {
      return redirectRes(`/student?section=forum&forum_branch=${encodeURIComponent(branch)}&error=` + encodeURIComponent("اكتب مشاركتك أو أرفق صورة."));
    }
    const imageBytes = imageUrl ? imageDataUrlSize(imageUrl) : 0;
    if (message.length > 4000 || (imageUrl && (imageBytes < 0 || imageBytes > MAX_IMAGE_BYTES))) {
      return redirectRes(`/student?section=forum&forum_branch=${encodeURIComponent(branch)}&error=` + encodeURIComponent("الصورة غير صالحة أو تجاوزت 4 ميجابايت، أو أن المشاركة أطول من المسموح."));
    }
    const phone = normalizePhone(student.phone);
    const forumQuota = await consumeForumQuota(
      safeEnv,
      `student-forum-usage:${phone}`,
      Boolean(imageUrl)
    );
    if (!forumQuota.allowed) {
      const error = imageUrl && forumQuota.images >= FORUM_IMAGE_LIMIT
        ? "وصلت إلى الحد المسموح: 3 صور خلال 20 ساعة."
        : "وصلت إلى الحد المسموح: 20 مشاركة خلال 20 ساعة.";
      return redirectRes(`/student?section=forum&forum_branch=${encodeURIComponent(branch)}&error=` + encodeURIComponent(error));
    }
    const id = "fp_" + Date.now();
    await fsSet(safeEnv, "forum_posts", id, {
      branch,
      student_name: student.full_name,
      student_phone: student.phone,
      student_grade: student.grade,
      message,
      image_url: imageUrl,
      reply: "",
      replied_by: "",
      created_at: new Date().toISOString()
    });
    return redirectRes(`/student?section=forum&forum_branch=${encodeURIComponent(branch)}&notice=` + encodeURIComponent("تم نشر مشاركتك في المنتدى بنجاح."));
  }

  if (path === "/student/exam-action" && req.method === "POST") {
    if (!student) return redirectRes("/student?tab=login");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/student?section=exams&error=" + encodeURIComponent("تعذر قراءة إجابات الواجب.")); }
    const examId = String(fd.get("exam_id") || "");
    const actionType = String(fd.get("action_type") || "finish");
    if (!["save", "finish"].includes(actionType)) {
      return redirectRes("/student?section=exams&error=" + encodeURIComponent("نوع العملية غير صالح."));
    }
    const ex = await fsGet(safeEnv, "exams", examId);
    if (!ex) return redirectRes("/student?section=exams&error=" + encodeURIComponent("الواجب غير موجود."));
    const [lectures, exams, existingSubs] = await Promise.all([
      fsList(safeEnv, "lectures"),
      fsList(safeEnv, "exams"),
      fsList(safeEnv, "submissions")
    ]);
    if (!canStudentAccessExam(student, ex, lectures, exams, existingSubs)) {
      return redirectRes("/student?section=exams&error=" + encodeURIComponent("هذا الامتحان غير متاح لصفك أو فرعك حالياً، أو أن المحاضرة غير مفتوحة."));
    }
    const alreadySubmitted = existingSubs.some(s => String(s.student_phone) === String(student.phone) && String(s.exam_id) === String(examId));
    if (alreadySubmitted) {
      return redirectRes("/student?section=results&error=" + encodeURIComponent("تم تسليم هذا الامتحان مسبقاً ولا يمكن حله مرة أخرى."));
    }

    const questions = Array.isArray(ex.questions) ? ex.questions : [];
    if (!questions.length || questions.some(q =>
      !q || !Array.isArray(q.options) || q.options.length < 2 ||
      !Number.isInteger(Number(q.correct_idx)) || Number(q.correct_idx) < 0 ||
      Number(q.correct_idx) >= q.options.length
    )) {
      return redirectRes("/student?section=exams&error=" + encodeURIComponent("بيانات هذا الامتحان غير مكتملة. أبلغ الإدارة."));
    }
    const answers = questions.map((_, i) => {
      const raw = fd.get(`q_${i}`);
      return raw === null || raw === undefined || raw === "" ? -1 : Number(raw);
    });
    if (answers.some((answer, index) =>
      !Number.isInteger(answer) || answer < -1 ||
      (answer >= 0 && answer >= questions[index].options.length) ||
      (actionType === "finish" && answer < 0)
    )) {
      return redirectRes("/student?section=exams&error=" + encodeURIComponent("أجب عن جميع الأسئلة باختيار صحيح قبل التسليم، أو احفظ كمسودة."));
    }

    const draftId = `${student.phone}_${examId}`;

    if (actionType === "save") {
      await fsSet(safeEnv, "exam_drafts", draftId, {
        student_phone: student.phone,
        exam_id: examId,
        answers,
        updated_at: new Date().toISOString()
      });
      return redirectRes("/student?section=exams&notice=" + encodeURIComponent("تم حفظ الواجب كمسودة. يمكنك استكماله في أي وقت."));
    }

    let score = 0;
    const details = questions.map((q, i) => {
      const chosenIdx = answers[i];
      const correctIdx = Number(q.correct_idx ?? 0);
      const isCorrect = chosenIdx === correctIdx;
      if (isCorrect) score++;
      const opts = Array.isArray(q.options) ? q.options : [];
      return {
        question: q.text || "",
        student_answer: chosenIdx >= 0 && chosenIdx < opts.length ? opts[chosenIdx] : "لم تُجب",
        correct_answer: opts[correctIdx] || "",
        is_correct: isCorrect
      };
    });

    const total = Math.max(1, questions.length);
    const wrongCount = total - score;
    const pct = Math.round((score / total) * 100);

    await fsSet(safeEnv, "submissions", `${student.phone}_${examId}_${Date.now()}`, {
      student_phone: student.phone,
      student_name: student.full_name,
      exam_id: examId,
      exam_title: ex.title,
      branch: ex.branch || "عام",
      score,
      wrong_count: wrongCount,
      total,
      pct,
      details,
      submitted_at: new Date().toISOString()
    });

    await fsDelete(safeEnv, "exam_drafts", draftId);
    return redirectRes("/student?section=results&notice=" + encodeURIComponent(`تم تسليم الواجب! نسبتك ${pct}% وعدد أخطائك ${wrongCount}.`));
  }

  if (path === "/admin") {
    const section = url.searchParams.get("section") || "students";
    const error = url.searchParams.get("error") || "";
    const notice = url.searchParams.get("notice") || "";
    const rankGrade = url.searchParams.get("rank_grade") || GRADES[0];
    const preselectLectureId = url.searchParams.get("lecture_id") || "";

    let data = {
      students: [],
      lectures: [],
      exams: [],
      submissions: [],
      watched: [],
      codes: [],
      discounts: [],
      teamMembers: [],
      forumPosts: [],
      supportThreads: [],
      recitationResults: [],
      rankingGrade: rankGrade,
      preselectLectureId
    };
    if (isAdminAuthed) {
      data = {
        students: await fsList(safeEnv, "students"),
        lectures: await fsList(safeEnv, "lectures"),
        exams: await fsList(safeEnv, "exams"),
        submissions: await fsList(safeEnv, "submissions"),
        watched: await fsList(safeEnv, "watched"),
        codes: await fsList(safeEnv, "codes"),
        discounts: await fsList(safeEnv, "discounts"),
        teamMembers: await fsList(safeEnv, "team_members"),
        forumPosts: await fsList(safeEnv, "forum_posts"),
        supportThreads: await fsList(safeEnv, "support_threads"),
        recitationResults: await fsList(safeEnv, "recitation_results"),
        rankingGrade: rankGrade,
        preselectLectureId
      };
    }
    return htmlRes(
      renderLayout("لوحة الأدمن", settings, student, isStaff, renderAdminPage(settings, isAdminAuthed, data, section, error, notice), {
        showSupportWidget: false
      })
    );
  }

  if (path === "/admin/login" && req.method === "POST") {
    const clientIp = req.headers.get("CF-Connecting-IP") || "unknown";
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?error=" + encodeURIComponent("تعذر قراءة بيانات الدخول.")); }
    const emailInput = String(fd.get("username") || fd.get("email") || "").trim();
    const passInput = String(fd.get("password") || "");
    const ipKey = `admin-login:ip:${clientIp}`;
    const accountKey = `admin-login:email:${emailInput.toLowerCase()}`;
    const [ipFailures, accountFailures] = await Promise.all([
      getRateLimitCount(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
      getRateLimitCount(safeEnv, accountKey, AUTH_ATTEMPT_WINDOW_MS)
    ]);
    if (Math.max(ipFailures, accountFailures) >= MAX_AUTH_FAILURES) {
      await recordSecurityEvent(safeEnv, "admin_login_locked", "تم حظر محاولة دخول أدمن بسبب تكرار الفشل.", clientIp);
      return redirectRes("/admin?error=" + encodeURIComponent("تم إيقاف محاولات دخول الأدمن مؤقتاً بعد 5 محاولات فاشلة."));
    }
    const ok = await verifyAdminCredentials(safeEnv, settings, emailInput, passInput);
    if (!ok) {
      const failures = await Promise.all([
        incrementRateLimit(safeEnv, ipKey, AUTH_ATTEMPT_WINDOW_MS),
        incrementRateLimit(safeEnv, accountKey, AUTH_ATTEMPT_WINDOW_MS)
      ]);
      await recordSecurityEvent(safeEnv, "admin_login_failed", "فشل تسجيل دخول الأدمن.", clientIp);
      return redirectRes("/admin?error=" + encodeURIComponent(
        Math.max(...failures) >= MAX_AUTH_FAILURES
          ? "تم إيقاف محاولات دخول الأدمن مؤقتاً بعد 5 محاولات فاشلة."
          : "بيانات دخول الأدمن غير صحيحة."
      ));
    }
    if (
      settings.admin_password ||
      (settings.admin_password_hash && !String(settings.admin_password_hash).startsWith("pbkdf2$"))
    ) {
      settings.admin_password_hash = await hashPassword(passInput);
      delete settings.admin_password;
      await fsSet(safeEnv, "settings", "main", settings);
    }
    await clearRateLimits(safeEnv, [ipKey, accountKey]);
    const token = await makeToken({ role: "admin", email: emailInput }, secret, 60 * 60);
    return redirectRes("/admin?section=students", {
      "Set-Cookie": setCookieHeader("nb_admin", token, 60 * 60)
    });
  }

  if (!isAdminAuthed) return redirectRes("/admin");

  if (path === "/admin/delete-all-students" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر قراءة تأكيد الحذف.")); }
    if (String(fd.get("confirm_all") || "") !== "YES") {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("لم يتم تأكيد الحذف مرتين."));
    }
    const students = await fsList(safeEnv, "students");
    if (!students.length) {
      return redirectRes("/admin?section=students&notice=" + encodeURIComponent("لا يوجد طلاب لحذفهم."));
    }
    const phones = new Set(students.map(item => normalizePhone(item.phone || item.id)).filter(Boolean));
    const relatedCollections = ["submissions", "watched", "exam_drafts", "forum_posts", "support_threads"];
    const relatedDocs = (await Promise.all(relatedCollections.map(async collection => ({
      collection,
      documents: await fsList(safeEnv, collection)
    })))).flatMap(group => group.documents
      .filter(document => phones.has(normalizePhone(document.student_phone || "")))
      .map(document => [group.collection, document.id]));
    const deleteTargets = [
      ...students.map(item => ["students", item.id]),
      ...relatedDocs
    ];
    let deleted = 0;
    for (const [collection, id] of deleteTargets) {
      if (await fsDelete(safeEnv, collection, id)) deleted++;
    }
    if (deleted !== deleteTargets.length) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent(`تعذر حذف بعض البيانات (${deleted}/${deleteTargets.length}). أعد المحاولة للتأكد من اكتمال الحذف.`));
    }
    return redirectRes("/admin?section=students&notice=" + encodeURIComponent(`تم حذف ${students.length} طالباً وجميع بياناتهم المرتبطة.`));
  }

  if (path === "/admin/toggle-center-lecture" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=activate_center_lectures&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const lecId = String(fd.get("lecture_id") || "").trim();
    const mode = String(fd.get("mode") || "unlock");

    const st = await fsGet(safeEnv, "students", phone);
    if (!st) {
      return redirectRes("/admin?section=activate_center_lectures&error=" + encodeURIComponent("الطالب غير موجود."));
    }

    let unlockedList = Array.isArray(st.unlocked_lectures) ? st.unlocked_lectures.map(String) : [];
    let lockedList = Array.isArray(st.locked_lectures) ? st.locked_lectures.map(String) : [];

    if (mode === "lock") {
      unlockedList = unlockedList.filter(id => id !== lecId);
      if (!lockedList.includes(lecId)) lockedList.push(lecId);
      const lec = await fsGet(safeEnv, "lectures", lecId);
      if (lec && st.center_code) {
        const stCodeUp = String(st.center_code).trim().toUpperCase();
        lec.attended_codes = (Array.isArray(lec.attended_codes) ? lec.attended_codes : [])
          .map(c => String(c || "").trim().toUpperCase())
          .filter(c => c !== stCodeUp);
        await fsSet(safeEnv, "lectures", lecId, lec);
      }
    } else {
      lockedList = lockedList.filter(id => id !== lecId);
      if (!unlockedList.includes(lecId)) unlockedList.push(lecId);
    }

    st.unlocked_lectures = unlockedList;
    st.locked_lectures = lockedList;
    await fsSet(safeEnv, "students", phone, st);

    return redirectRes("/admin?section=activate_center_lectures&notice=" + encodeURIComponent(mode === "lock" ? `تم قفل المحاضرة عن الطالب ${st.full_name}.` : `تم فتح المحاضرة للطالب ${st.full_name}.`));
  }

  if (path === "/admin/create-team" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=add_team&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const teamName = String(fd.get("team_name") || "").trim();
    const teamPhone = normalizePhone(fd.get("team_phone") || "");
    const teamCode = String(fd.get("team_code") || "").trim();
    if (!teamName || !teamPhone || !teamCode) {
      return redirectRes("/admin?section=add_team&error=" + encodeURIComponent("يرجى إدخال اسم عضو التيم ورقم هاتفه والكود."));
    }
    const id = "tm_" + Date.now();
    await fsSet(safeEnv, "team_members", id, {
      name: teamName,
      phone: teamPhone,
      code: teamCode,
      can_forum: String(fd.get("can_forum") || "") === "yes",
      can_support: String(fd.get("can_support") || "") === "yes",
      can_attendance: String(fd.get("can_attendance") || "") === "yes",
      can_manage_results: String(fd.get("can_manage_results") || "") === "yes",
      can_edit_students: String(fd.get("can_edit_students") || "") === "yes",
      can_reset_student_passwords: String(fd.get("can_reset_student_passwords") || "") === "yes",
      can_generate_codes: String(fd.get("can_generate_codes") || "") === "yes",
      active_session_id: "",
      created_at: new Date().toISOString()
    });
    return redirectRes("/admin?section=add_team&notice=" + encodeURIComponent(`تم إضافة عضو التيم (${teamName}) بنجاح.`));
  }

  if (path === "/admin/update-team" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=add_team&error=" + encodeURIComponent("تعذر قراءة بيانات التيم.")); }
    const teamId = String(fd.get("team_id") || "").trim();
    const teamName = String(fd.get("team_name") || "").trim();
    const teamPhone = normalizePhone(fd.get("team_phone") || "");
    const teamCode = String(fd.get("team_code") || "").trim();
    if (!teamId || !teamName || !teamPhone || !teamCode) {
      return redirectRes("/admin?section=add_team&error=" + encodeURIComponent("يرجى إدخال اسم التيم ورقم هاتفه والكود."));
    }
    const member = await fsGet(safeEnv, "team_members", teamId);
    if (!member) {
      return redirectRes("/admin?section=add_team&error=" + encodeURIComponent("عضو التيم غير موجود."));
    }
    member.name = teamName;
    member.phone = teamPhone;
    member.code = teamCode;
    member.can_forum = String(fd.get("can_forum") || "") === "yes";
    member.can_support = String(fd.get("can_support") || "") === "yes";
    member.can_attendance = String(fd.get("can_attendance") || "") === "yes";
    member.can_manage_results = String(fd.get("can_manage_results") || "") === "yes";
    member.can_edit_students = String(fd.get("can_edit_students") || "") === "yes";
    member.can_reset_student_passwords = String(fd.get("can_reset_student_passwords") || "") === "yes";
    member.can_generate_codes = String(fd.get("can_generate_codes") || "") === "yes";
    member.active_session_id = "";
    await fsSet(safeEnv, "team_members", teamId, member);
    return redirectRes("/admin?section=add_team&notice=" + encodeURIComponent(`تم تعديل بيانات عضو التيم (${teamName}) بنجاح.`));
  }

  if (path === "/admin/delete-team" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=add_team&error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const teamId = String(fd.get("team_id") || "");
    if (teamId) await fsDelete(safeEnv, "team_members", teamId);
    return redirectRes("/admin?section=add_team&notice=" + encodeURIComponent("تم حذف عضو التيم."));
  }

  if (path === "/admin/support-reply" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=support&error=" + encodeURIComponent("تعذر قراءة الرد.")); }
    const sid = String(fd.get("session_id") || "").trim();
    const replyText = String(fd.get("reply_text") || "").trim();
    const imageUrl = String(fd.get("image_url") || "").trim();
    const audioUrl = String(fd.get("audio_url") || "").trim();
    if ((!replyText && !imageUrl && !audioUrl) ||
      (imageUrl && (!/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(imageUrl) || imageUrl.length > 650_000)) ||
      (audioUrl && (!/^data:audio\/[a-z0-9.+-]+(?:;[a-z0-9=.+_-]+)*;base64,[A-Za-z0-9+/=]+$/i.test(audioUrl) || audioUrl.length > 1_000_000))) {
      return redirectRes("/admin?section=support&error=" + encodeURIComponent("الرد فارغ أو أن الصورة/التسجيل غير صالح أو حجمه كبير."));
    }
    const th = sid ? await fsGet(safeEnv, "support_threads", sid) : null;
    if (!th) return redirectRes("/admin?section=support&error=" + encodeURIComponent("محادثة الدعم غير موجودة."));
    const msgs = Array.isArray(th.messages) ? th.messages : [];
    msgs.push({
      id: "adm_" + Date.now(),
      sender: "admin",
      sender_name: "الأدمن",
      text: replyText,
      image_url: imageUrl,
      audio_url: audioUrl,
      at: new Date().toISOString()
    });
    th.messages = msgs;
    th.updated_at = new Date().toISOString();
    if (!await fsSet(safeEnv, "support_threads", sid, th)) {
      return redirectRes("/admin?section=support&error=" + encodeURIComponent("تعذر حفظ رد الدعم الفني."));
    }
    return redirectRes("/admin?section=support&notice=" + encodeURIComponent("تم إرسال رد الدعم الفني."));
  }

  if (path === "/admin/reply-forum" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=forum&error=" + encodeURIComponent("تعذر قراءة الرد.")); }
    const postId = String(fd.get("post_id") || "");
    const reply = String(fd.get("reply") || "").trim();
    const replyImage = String(fd.get("reply_image_url") || "").trim();
    const replyAudio = String(fd.get("reply_audio_url") || "").trim();
    const removeReplyImage = String(fd.get("remove_reply_image") || "") === "yes";
    const removeReplyAudio = String(fd.get("remove_reply_audio") || "") === "yes";
    if (replyImage && (!/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(replyImage) || replyImage.length > 650_000)) {
      return redirectRes("/admin?section=forum&error=" + encodeURIComponent("صورة الرد غير صالحة أو حجمها كبير."));
    }
    if (replyAudio && (!/^data:audio\/[a-z0-9.+-]+(?:;[a-z0-9=.+_-]+)*;base64,[A-Za-z0-9+/=]+$/i.test(replyAudio) || replyAudio.length > 1_000_000)) {
      return redirectRes("/admin?section=forum&error=" + encodeURIComponent("التسجيل الصوتي غير صالح أو حجمه كبير."));
    }
    if (!reply && !replyImage && !replyAudio && !removeReplyImage && !removeReplyAudio) {
      return redirectRes("/admin?section=forum&error=" + encodeURIComponent("اكتب الرد أو أرفق صورة أو تسجيلاً صوتياً."));
    }
    const post = await fsGet(safeEnv, "forum_posts", postId);
    if (!post) return redirectRes("/admin?section=forum&error=" + encodeURIComponent("رسالة المنتدى غير موجودة."));
    post.reply = reply;
    if (removeReplyImage) post.reply_image_url = "";
    if (removeReplyAudio) post.reply_audio_url = "";
    if (replyImage) post.reply_image_url = replyImage;
    if (replyAudio) post.reply_audio_url = replyAudio;
    post.replied_by = "الأدمن";
    post.replied_at = new Date().toISOString();
    if (!await fsSet(safeEnv, "forum_posts", postId, post)) {
      return redirectRes("/admin?section=forum&error=" + encodeURIComponent("تعذر حفظ الرد أو المرفقات."));
    }
    return redirectRes("/admin?section=forum&notice=" + encodeURIComponent("تم حفظ الرد في المنتدى."));
  }

  if (path === "/admin/delete-forum" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=forum&error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const postId = String(fd.get("post_id") || "");
    if (postId) await fsDelete(safeEnv, "forum_posts", postId);
    return redirectRes("/admin?section=forum&notice=" + encodeURIComponent("تم حذف الرسالة من المنتدى."));
  }

  if (path === "/admin/save-recitation-result" && req.method === "POST") {
    if (!isAdminAuthed) return redirectRes("/admin");
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=center_results&error=" + encodeURIComponent("تعذر قراءة بيانات النتيجة.")); }
    const resultType = String(fd.get("result_type") || "");
    const assessmentValue = String(fd.get("assessment_id") || "").trim();
    const studentCode = normalizeCenterCode(fd.get("student_code") || "");
    const studentGrade = String(fd.get("student_grade") || "").trim();
    const scoreText = String(fd.get("score") || "").trim();
    const score = Number(scoreText);
    const assessmentTitleInput = String(fd.get("assessment_title") || "").trim();
    const [assessmentType, assessmentId] = assessmentValue.split(":", 2);
    if (!["assessment", "comprehensive"].includes(resultType) ||
      (resultType === "assessment" && (!["exam", "lecture"].includes(assessmentType) || !assessmentId)) ||
      (resultType === "comprehensive" && (!assessmentTitleInput || assessmentTitleInput.length > 100)) ||
      !isValidCenterCode(studentCode) || !GRADES.includes(studentGrade) ||
      !scoreText || !Number.isFinite(score) || score < 0 || score > 20) {
      return redirectRes("/admin?section=center_results&error=" + encodeURIComponent("راجع الصف وكود الطالب والامتحان والدرجة من 0 إلى 20."));
    }
    const [lecture, exam, students] = await Promise.all([
      resultType === "assessment" && assessmentType === "lecture" ? fsGet(safeEnv, "lectures", assessmentId) : Promise.resolve(null),
      resultType === "assessment" && assessmentType === "exam" ? fsGet(safeEnv, "exams", assessmentId) : Promise.resolve(null),
      fsList(safeEnv, "students")
    ]);
    const linkedLecture = exam?.lecture_id ? await fsGet(safeEnv, "lectures", String(exam.lecture_id)) : null;
    const targetLecture = lecture || linkedLecture;
    const assessmentTitle = resultType === "comprehensive"
      ? assessmentTitleInput
      : String(exam?.title || lecture?.title || "");
    const targetExists = resultType === "comprehensive" || Boolean(exam || lecture);
    const matchedStudent = students.find(item =>
      Boolean(item.is_center_student || item.center_code) &&
      String(item.center_code || "").trim().toUpperCase() === studentCode
    );
    if (!targetExists || !matchedStudent) {
      return redirectRes("/admin?section=center_results&error=" + encodeURIComponent("الامتحان أو الحصة أو كود طالب السنتر غير موجود."));
    }
    if (String(matchedStudent.grade || "") !== studentGrade ||
      (targetLecture?.grade && String(targetLecture.grade) !== studentGrade)) {
      return redirectRes("/admin?section=center_results&error=" + encodeURIComponent("الطالب أو الحصة لا يطابق الصف المختار."));
    }
    const studentPhone = normalizePhone(matchedStudent.phone);
    const resultId = resultType === "comprehensive"
      ? `comprehensive_${studentPhone}_${(await sha256(assessmentTitle.toLowerCase())).slice(0, 20)}`
      : assessmentType === "exam"
        ? `exam_${assessmentId}_${studentPhone}`
        : `${assessmentId}_${studentPhone}`;
    const saved = await fsSet(safeEnv, "recitation_results", resultId, {
      student_phone: studentPhone,
      student_code: studentCode,
      student_name: String(matchedStudent.full_name || ""),
      student_grade: studentGrade,
      result_type: resultType === "comprehensive" ? "comprehensive" : assessmentType,
      assessment_id: resultType === "assessment" ? assessmentId : "",
      assessment_title: assessmentTitle,
      lecture_id: String(targetLecture?.id || ""),
      lecture_title: String(targetLecture?.title || ""),
      score,
      total: 20,
      updated_by: "الأدمن",
      updated_at: new Date().toISOString()
    });
    if (!saved) {
      return redirectRes("/admin?section=center_results&error=" + encodeURIComponent("تعذر حفظ النتيجة."));
    }
    return redirectRes("/admin?section=center_results&notice=" + encodeURIComponent(`تم حفظ الدرجة ${score} من 20 للطالب ${matchedStudent.full_name} في ${assessmentTitle}.`));
  }

  if (path === "/admin/generate-codes" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=codes&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const type = String(fd.get("code_type") || "center");
    const branch = String(fd.get("branch") || BRANCHES[0]);
    const count = Math.min(50, Math.max(1, Number(fd.get("count") || 1)));
    if (!["center", "branch"].includes(type) || (type === "branch" && !BRANCHES.includes(branch))) {
      return redirectRes("/admin?section=codes&error=" + encodeURIComponent("نوع الكود أو الفرع غير صالح."));
    }

    let centerCodes = [];
    if (type === "center") {
      const [existingCodes, students] = await Promise.all([
        fsList(safeEnv, "codes"),
        fsList(safeEnv, "students")
      ]);
      const usedCodes = new Set([
        ...existingCodes.filter(item => item.type === "center").map(item => normalizeCenterCode(item.code)),
        ...students.map(item => normalizeCenterCode(item.center_code))
      ].filter(Boolean));
      try {
        for (let i = 0; i < count; i++) centerCodes.push(generateCenterCodeMY(usedCodes));
      } catch {
        return redirectRes("/admin?section=codes&error=" + encodeURIComponent("نفدت أكواد السنتر المتاحة بصيغة MY وثلاثة أرقام."));
      }
    }

    for (let i = 0; i < count; i++) {
      const codeStr = type === "center"
        ? centerCodes[i]
        : ("BR-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      const id = `${codeStr}_${Date.now()}_${i}`;
      await fsSet(safeEnv, "codes", id, {
        code: codeStr,
        type,
        branch: type === "center" ? "ALL" : branch,
        used: false,
        used_by: "",
        created_by: "الأدمن",
        created_at: new Date().toISOString()
      });
    }
    return redirectRes("/admin?section=codes&notice=" + encodeURIComponent(`تم توليد ${count} كود بنجاح.`));
  }

  if (path === "/admin/delete-code" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=codes&error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const codeId = String(fd.get("code_id") || "");
    if (codeId) await fsDelete(safeEnv, "codes", codeId);
    return redirectRes("/admin?section=codes&notice=" + encodeURIComponent("تم حذف الكود."));
  }

  if (path === "/admin/create-discount" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=codes&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const rawCode = String(fd.get("discount_code") || "").trim().toUpperCase();
    const amount = Math.min(COURSE_PRICE_EGP, Math.max(1, Number(fd.get("discount_amount") || 50)));
    const codeStr = rawCode || ("DISC-" + Math.random().toString(36).slice(2, 7).toUpperCase());
    const id = `disc_${codeStr}_${Date.now()}`;
    await fsSet(safeEnv, "discounts", id, {
      code: codeStr,
      amount,
      used: false,
      used_by: "",
      created_at: new Date().toISOString()
    });
    return redirectRes("/admin?section=codes&notice=" + encodeURIComponent(`تم إنشاء كود الخصم (${codeStr}) بقيمة ${amount} ج لمرة واحدة.`));
  }

  if (path === "/admin/delete-discount" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=codes&error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const discountId = String(fd.get("discount_id") || "");
    if (discountId) await fsDelete(safeEnv, "discounts", discountId);
    return redirectRes("/admin?section=codes&notice=" + encodeURIComponent("تم حذف كود الخصم."));
  }

  if (path === "/admin/add-lecture" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("تعذر قراءة بيانات المحاضرة.")); }
    const title = String(fd.get("title") || "").trim();
    const branch = String(fd.get("branch") || "").trim();
    const grade = String(fd.get("grade") || "").trim();
    const track = String(fd.get("track") || "").trim();
    const orderNum = Math.max(1, Number(fd.get("order_num") || 1));
    const videoUrl = String(fd.get("video_url") || "").trim();
    const customJsonRaw = String(fd.get("custom_items_json") || "[]");

    if (!BRANCHES.includes(branch) || !GRADES.includes(grade) || !TRACKS.includes(track)) {
      return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("اختر صفاً وفرعاً وشعبة صالحة للمحاضرة."));
    }

    let customItems = [];
    try {
      const parsed = JSON.parse(customJsonRaw);
      if (Array.isArray(parsed)) customItems = parsed;
    } catch {}

    const submittedResourceUrls = [
      videoUrl,
      ...customItems.map(item => String(item?.url || "").trim())
    ].filter(Boolean);
    if (submittedResourceUrls.some(resource => !isSupportedLectureResource(resource))) {
      return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("المصدر غير مدعوم. الصق رابطاً صالحاً أو كود iframe لمصدر فيديو أو PDF مدعوم."));
    }

    if (title) {
      const id = "lec_" + Date.now();
      await fsSet(safeEnv, "lectures", id, {
        title,
        branch,
        grade,
        track,
        order_num: orderNum,
        video_url: videoUrl,
        custom_items: customItems
      });
      const matchingStudents = (await fsList(safeEnv, "students")).filter(st => {
        const isCenterStudent = Boolean(st.is_center_student || st.center_code);
        const hasBranchAccess = isCenterStudent ||
          (Array.isArray(st.branches) && st.branches.map(String).includes(branch));
        return hasBranchAccess && lectureMatchesStudentGroup({ grade, track }, st);
      });
      await Promise.all(matchingStudents.map(st => {
        const notifications = Array.isArray(st.lecture_notifications) ? st.lecture_notifications : [];
        const notification = {
          key: `lecture_${id}`,
          kind: "محاضرة جديدة",
          title: `نزلت محاضرة جديدة: ${title}`,
          preview: `الفرع: ${branch} • الصف: ${grade}`,
          branch,
          grade,
          track,
          href: `/student?section=branch&branch=${encodeURIComponent(branch)}`,
          created_at: new Date().toISOString()
        };
        st.lecture_notifications = [
          notification,
          ...notifications.filter(item => String(item.key || "") !== notification.key)
        ].slice(0, 20);
        return fsSet(safeEnv, "students", String(st.phone || st.id), st);
      }));
    }
    return redirectRes("/admin?section=lectures&notice=" + encodeURIComponent("تمت إضافة المحاضرة وعناصرها بنجاح."));
  }

  if (path === "/admin/delete-lecture" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const id = String(fd.get("lecture_id") || "");
    if (id) await fsDelete(safeEnv, "lectures", id);
    return redirectRes("/admin?section=lectures&notice=" + encodeURIComponent("تم حذف المحاضرة."));
  }

  if (path === "/admin/toggle-lecture-visibility" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("تعذر قراءة بيانات المحاضرة.")); }
    const id = String(fd.get("lecture_id") || "").trim();
    const mode = String(fd.get("mode") || "");
    const lecture = id ? await fsGet(safeEnv, "lectures", id) : null;
    if (!lecture || !["lock", "unlock"].includes(mode)) {
      return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("المحاضرة غير موجودة أو طلب القفل غير صالح."));
    }
    lecture.is_locked = mode === "lock";
    if (!await fsSet(safeEnv, "lectures", id, lecture)) {
      return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("تعذر حفظ حالة المحاضرة."));
    }
    return redirectRes("/admin?section=lectures&notice=" + encodeURIComponent(mode === "lock" ? "تم قفل المحاضرة على طلاب المنصة." : "تم فتح المحاضرة للطلاب."));
  }

  if (path === "/admin/delete-lectures" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("تعذر قراءة اختيارات الحذف.")); }
    const mode = String(fd.get("mode") || "");
    const lectures = await fsList(safeEnv, "lectures");
    const targets = mode === "grade"
      ? lectures.filter(lecture => String(lecture.grade || "") === String(fd.get("grade") || ""))
      : mode === "selected"
        ? lectures.filter(lecture => fd.getAll("lecture_ids").map(String).includes(String(lecture.id)))
        : [];
    if (!targets.length) {
      return redirectRes("/admin?section=lectures&error=" + encodeURIComponent("حدد محاضرة واحدة على الأقل للحذف."));
    }

    const lectureIds = new Set(targets.map(lecture => String(lecture.id)));
    const [exams, watched, drafts] = await Promise.all([
      fsList(safeEnv, "exams"),
      fsList(safeEnv, "watched"),
      fsList(safeEnv, "exam_drafts")
    ]);
    const examIds = new Set(exams
      .filter(exam => lectureIds.has(String(exam.lecture_id || "")))
      .map(exam => String(exam.id)));
    const linkedDocs = [
      ...exams.filter(exam => examIds.has(String(exam.id))).map(exam => ["exams", exam.id]),
      ...watched.filter(item => lectureIds.has(String(item.lecture_id || ""))).map(item => ["watched", item.id]),
      ...drafts.filter(draft => examIds.has(String(draft.exam_id || ""))).map(draft => ["exam_drafts", draft.id]),
      ...targets.map(lecture => ["lectures", lecture.id])
    ];
    let deleted = 0;
    for (const [collection, id] of linkedDocs) {
      if (await fsDelete(safeEnv, collection, id)) deleted++;
    }
    if (deleted !== linkedDocs.length) {
      return redirectRes("/admin?section=lectures&error=" + encodeURIComponent(`تم حذف ${deleted} من ${linkedDocs.length} سجل. راجع القائمة وحاول مرة أخرى للمحاضرات المتبقية.`));
    }
    return redirectRes("/admin?section=lectures&notice=" + encodeURIComponent(`تم حذف ${targets.length} محاضرة والواجبات وسجلات المشاهدة المرتبطة بها.`));
  }

  if (path === "/admin/add-exam" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=exams&error=" + encodeURIComponent("تعذر قراءة بيانات الاختبار.")); }
    const title = String(fd.get("title") || "").trim();
    const branch = String(fd.get("branch") || BRANCHES[0]).trim();
    const lectureId = String(fd.get("lecture_id") || "").trim();
    const examType = String(fd.get("exam_type") || "standard");
    const grade = String(fd.get("grade") || "").trim();
    const track = String(fd.get("track") || "").trim();
    const questionsJson = String(fd.get("questions_json") || "[]");

    let questions = [];
    try {
      const parsed = JSON.parse(questionsJson);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(q =>
          q && typeof q === "object" &&
          String(q.image_url || "").length <= Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 128 &&
          (String(q.text || "").trim() || String(q.image_url || "")) &&
          Array.isArray(q.options) && q.options.length >= 2 &&
          q.options.every(option => typeof option === "string" && option.trim().length > 0) &&
          Number.isInteger(Number(q.correct_idx)) && Number(q.correct_idx) >= 0 && Number(q.correct_idx) < q.options.length &&
          (!q.image_url || (
            /^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(String(q.image_url)) &&
            imageDataUrlSize(String(q.image_url)) <= MAX_IMAGE_BYTES
          ))
      )) {
        questions = parsed.map(q => ({
          text: String(q.text || "").trim() || "سؤال صورة",
          image_url: String(q.image_url || ""),
          options: q.options.map(option => option.trim()),
          correct_idx: Number(q.correct_idx)
        }));
      }
    } catch {}

    if (!title || !BRANCHES.includes(branch) || !["standard", "comprehensive"].includes(examType) ||
      (grade && !GRADES.includes(grade)) || (track && !TRACKS.includes(track)) ||
      (examType === "comprehensive" && (!grade || !track)) || !questions.length) {
      return redirectRes("/admin?section=exams&error=" + encodeURIComponent("تحقق من عنوان الاختبار والفرع والصف والشعبة والأسئلة والإجابة الصحيحة."));
    }
    if (lectureId) {
      const linkedLecture = await fsGet(safeEnv, "lectures", lectureId);
      if (!linkedLecture || linkedLecture.branch !== branch || (grade && linkedLecture.grade !== grade) || (track && linkedLecture.track !== track)) {
        return redirectRes("/admin?section=exams&error=" + encodeURIComponent("المحاضرة المرتبطة لا تطابق الفرع أو الصف أو الشعبة المحددة."));
      }
    }
    if (title && questions.length > 0) {
      const id = "ex_" + Date.now();
      await fsSet(safeEnv, "exams", id, {
        title,
        branch,
        exam_type: examType,
        grade,
        track,
        lecture_id: lectureId,
        questions
      });
    }
    return redirectRes("/admin?section=exams&notice=" + encodeURIComponent("تم حفظ ونشر الواجب / الاختبار بنجاح."));
  }

  if (path === "/admin/delete-exam" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=exams&error=" + encodeURIComponent("تعذر قراءة الطلب.")); }
    const id = String(fd.get("exam_id") || "");
    if (id) await fsDelete(safeEnv, "exams", id);
    return redirectRes("/admin?section=exams&notice=" + encodeURIComponent("تم حذف الواجب / الاختبار."));
  }

  if (path === "/admin/grant-branches" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const selectedBranches = fd.getAll("branches").map(String);
    const st = await fsGet(safeEnv, "students", phone);
    if (st) {
      st.branches = Array.from(new Set([...(st.branches || []), ...selectedBranches]));
      await fsSet(safeEnv, "students", phone, st);
    }
    return redirectRes("/admin?section=students&notice=" + encodeURIComponent("تم تفعيل اشتراك الفروع المحددة للطالب."));
  }

  if (path === "/admin/revoke-branch" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const branchToRemove = String(fd.get("branch") || "").trim();
    const st = await fsGet(safeEnv, "students", phone);
    if (st && branchToRemove) {
      st.branches = (Array.isArray(st.branches) ? st.branches : []).filter(b => String(b) !== branchToRemove);
      await fsSet(safeEnv, "students", phone, st);
    }
    return redirectRes("/admin?section=students&notice=" + encodeURIComponent(`تم إلغاء تفعيل فرع (${branchToRemove}) عن الطالب.`));
  }

  if (path === "/admin/delete-student" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر قراءة البيانات.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    if (phone) {
      await fsDelete(safeEnv, "students", phone);
    }
    return redirectRes("/admin?section=students&notice=" + encodeURIComponent("تم حذف الطالب من المنصة."));
  }

  if (path === "/admin/terminate-student-sessions" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر قراءة بيانات الطالب.")); }
    const phone = normalizePhone(fd.get("phone") || "");
    const targetStudent = phone ? await fsGet(safeEnv, "students", phone) : null;
    if (!targetStudent) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("الطالب غير موجود."));
    }
    targetStudent.active_session_id = "";
    targetStudent.last_activity_at = "";
    if (!await fsSet(safeEnv, "students", phone, targetStudent)) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر إنهاء جلسات الطالب."));
    }
    return redirectRes("/admin?section=students&notice=" + encodeURIComponent(`تم إنهاء جميع جلسات الطالب ${targetStudent.full_name}.`));
  }

  if (path === "/admin/update-student" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=students&error=" + encodeURIComponent("تعذر قراءة بيانات الطالب.")); }
    const oldPhone = normalizePhone(fd.get("old_phone") || "");
    const newPhone = normalizePhone(fd.get("phone") || "");
    const fullName = String(fd.get("full_name") || "").trim();
    if (!oldPhone || !newPhone || !fullName) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("الاسم ورقم الهاتف حقول إلزامية."));
    }
    if (!isValidEgyptianPhone(newPhone)) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("أدخل رقم هاتف مصرياً صحيحاً يبدأ بـ 010 أو 011 أو 012 أو 015."));
    }

    const student = await fsGet(safeEnv, "students", oldPhone);
    if (!student) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("الطالب غير موجود."));
    }
    if (newPhone !== oldPhone) {
      const existing = await fsGet(safeEnv, "students", newPhone);
      if (existing) {
        return redirectRes("/admin?section=students&error=" + encodeURIComponent("رقم الهاتف الجديد مسجل لطالب آخر."));
      }
    }

    const parentPhone = normalizePhone(fd.get("parent_phone") || "");
    if (parentPhone && !isValidEgyptianPhone(parentPhone)) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("أدخل رقم هاتف ولي أمر صحيحاً يبدأ بـ 010 أو 011 أو 012 أو 015."));
    }
    if (parentPhone === newPhone) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("رقم ولي الأمر يجب أن يختلف عن رقم الطالب."));
    }
    const centerCode = normalizeCenterCode(fd.get("center_code") || "");
    if (centerCode && !isValidCenterCode(centerCode)) {
      return redirectRes("/admin?section=students&error=" + encodeURIComponent("كود السنتر الجديد يجب أن يكون MY متبوعاً بثلاثة أرقام."));
    }
    const newPassword = String(fd.get("password") || "").trim();

    student.full_name = fullName;
    student.phone = newPhone;
    student.parent_phone = parentPhone;
    student.governorate = String(fd.get("governorate") || "").trim();
    student.grade = String(fd.get("grade") || GRADES[0]).trim();
    student.track = String(fd.get("track") || TRACKS[0]).trim();
    student.center_code = centerCode;
    student.is_center_student = Boolean(centerCode);
    if (newPassword) {
      if (newPassword.length < 8) {
        return redirectRes("/admin?section=students&error=" + encodeURIComponent("كلمة سر الطالب يجب ألا تقل عن 8 أحرف."));
      }
      student.password_hash = await hashPassword(newPassword);
      delete student.password_plain;
      student.active_session_id = "";
    }

    if (newPhone !== oldPhone) {
      await fsDelete(safeEnv, "students", oldPhone);
      await fsSet(safeEnv, "students", newPhone, student);

      for (const col of ["submissions", "watched", "exam_drafts", "forum_posts", "support_threads"]) {
        const docs = await fsList(safeEnv, col);
        for (const doc of docs) {
          if (col === "submissions" && normalizePhone(doc.student_phone) === oldPhone) {
            doc.student_phone = newPhone;
            await fsSet(safeEnv, col, doc.id, doc);
          } else if (col === "watched" && normalizePhone(doc.student_phone) === oldPhone) {
            doc.student_phone = newPhone;
            await fsSet(safeEnv, col, doc.id, doc);
          } else if (col === "exam_drafts" && normalizePhone(doc.student_phone) === oldPhone) {
            doc.student_phone = newPhone;
            await fsSet(safeEnv, col, doc.id, doc);
          } else if (col === "forum_posts" && normalizePhone(doc.student_phone) === oldPhone) {
            doc.student_phone = newPhone;
            await fsSet(safeEnv, col, doc.id, doc);
          } else if (col === "support_threads" && normalizePhone(doc.student_phone) === oldPhone) {
            doc.student_phone = newPhone;
            await fsSet(safeEnv, col, doc.id, doc);
          }
        }
      }
    } else {
      await fsSet(safeEnv, "students", oldPhone, student);
    }

    return redirectRes("/admin?section=students&notice=" + encodeURIComponent(`تم تعديل بيانات الطالب (${fullName}) بنجاح.`));
  }

  if (path === "/admin/settings" && req.method === "POST") {
    let fd;
    try { fd = await req.formData(); } catch { return redirectRes("/admin?section=settings&error=" + encodeURIComponent("تعذر قراءة الإعدادات.")); }
    const newAdminEmail = String(fd.get("admin_email") || settings.admin_email || DEFAULT_ADMIN_EMAIL).trim();
    const newAdminPass = String(fd.get("new_admin_password") || "").trim();
    if (!newAdminEmail || newAdminEmail.length > 100) {
      return redirectRes("/admin?section=settings&error=" + encodeURIComponent("اسم مستخدم الأدمن مطلوب ويجب ألا يتجاوز 100 حرف."));
    }
    if (newAdminPass && newAdminPass.length < 8) {
      return redirectRes("/admin?section=settings&error=" + encodeURIComponent("كلمة مرور الأدمن يجب ألا تقل عن 8 أحرف."));
    }
    const courseCards = {};
    BRANCHES.forEach((branch, index) => {
      courseCards[branch] = {
        image_url: String(fd.get(`course_image_${index}`) || "").trim(),
        image_width: Math.max(60, Math.min(300, Number(fd.get(`course_width_${index}`) || 94))),
        image_height: Math.max(70, Math.min(300, Number(fd.get(`course_height_${index}`) || 112))),
        order_num: Math.max(1, Math.min(BRANCHES.length, Number(fd.get(`course_order_${index}`) || index + 1)))
      };
    });

    const updatedSettings = {
      admin_email: newAdminEmail,
      admin_password_hash: newAdminPass
        ? (await hashPassword(newAdminPass))
        : (settings.admin_password_hash || await hashPassword(settings.admin_password || env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD)),
      admin_password: "",
      vodafone_number: String(fd.get("vodafone_number") || "").trim(),
      admin_whatsapp: String(fd.get("admin_whatsapp") || "").trim(),
      facebook_url: String(fd.get("facebook_url") || "").trim(),
      tiktok_url: String(fd.get("tiktok_url") || "").trim(),
      google_site_verification: String(fd.get("google_site_verification") || "").trim(),
      teacher_image: String(fd.get("teacher_image") || TEACHER_MAIN_PHOTO).trim(),
      global_notice: String(fd.get("global_notice") || "").trim(),
      global_notice_image: String(fd.get("global_notice_image") || "").trim(),
      global_notice_height: Math.max(80, Math.min(800, Number(fd.get("global_notice_height") || 180))),
      global_notice_start: String(fd.get("global_notice_start") || "").trim(),
      global_notice_end: String(fd.get("global_notice_end") || "").trim(),
      course_cards: courseCards
    };

    if (!await fsSet(safeEnv, "settings", "main", updatedSettings)) {
      return redirectRes("/admin?section=settings&error=" + encodeURIComponent("تعذر حفظ الإعدادات. لم يتم تغيير بيانات دخول الأدمن."));
    }
    return redirectRes("/admin?section=settings&notice=" + encodeURIComponent("تم حفظ الإعدادات بنجاح."));
  }

  return htmlRes(renderLayout("غير موجود", settings, student, isStaff, `<div class="card" style="max-width:500px; margin:30px auto;"><h2>الصفحة غير موجودة</h2><a class="btn btn-blue" href="/">العودة للرئيسية</a></div>`), 404);
}

export default {
  async fetch(req, env) {
    try {
      return await handleRequest(req, env);
    } catch (err) {
      console.error("Worker request failed:", err);
      return new Response(
        `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>خطأ</title></head><body style="font-family:sans-serif;padding:24px;"><h3>حدث خطأ أثناء معالجة الطلب</h3><p>تعذر إكمال الطلب. حاول مرة أخرى لاحقاً.</p><a href="/">العودة للرئيسية</a></body></html>`,
        { status: 500, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
      );
    }
  }
};