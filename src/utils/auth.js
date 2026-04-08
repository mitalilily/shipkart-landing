const SESSION_KEY = "couriercart.auth.session";
const CHALLENGE_KEY = "couriercart.auth.challenge";
const OTP_TTL_MS = 5 * 60 * 1000;

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson(key) {
  if (!canUseStorage()) {
    return null;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeJson(key, value) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function removeItem(key) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(key);
}

function generateOtp() {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const values = new Uint32Array(1);
    window.crypto.getRandomValues(values);
    return String((values[0] % 900000) + 100000);
  }

  return String(Math.floor(Math.random() * 900000) + 100000);
}

export function normalizeEmail(value) {
  return String(value).trim().toLowerCase();
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value));
}

export function maskEmail(value) {
  const [user, domain] = normalizeEmail(value).split("@");

  if (!user || !domain) {
    return value;
  }

  const visible = user.length <= 2 ? user[0] : user.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(user.length - 2, 1))}@${domain}`;
}

export function readSession() {
  return readJson(SESSION_KEY);
}

export function clearChallenge() {
  removeItem(CHALLENGE_KEY);
}

export function signOut() {
  removeItem(SESSION_KEY);
  removeItem(CHALLENGE_KEY);
}

export function readChallenge() {
  const challenge = readJson(CHALLENGE_KEY);

  if (!challenge) {
    return null;
  }

  if (challenge.expiresAt <= Date.now()) {
    clearChallenge();
    return null;
  }

  return challenge;
}

export function requestOtp(email) {
  const normalizedEmail = normalizeEmail(email);

  if (!isValidEmail(normalizedEmail)) {
    throw new Error("Enter a valid email address to generate an OTP.");
  }

  const challenge = {
    email: normalizedEmail,
    maskedEmail: maskEmail(normalizedEmail),
    otp: generateOtp(),
    expiresAt: Date.now() + OTP_TTL_MS,
  };

  writeJson(CHALLENGE_KEY, challenge);
  return challenge;
}

export function verifyOtp(email, otp) {
  const challenge = readChallenge();

  if (!challenge) {
    return {
      ok: false,
      message: "Your OTP expired or is missing. Generate a fresh code and try again.",
    };
  }

  if (challenge.email !== normalizeEmail(email)) {
    return {
      ok: false,
      message: "The email address does not match the active OTP request.",
    };
  }

  if (String(otp).trim() !== challenge.otp) {
    return {
      ok: false,
      message: "That OTP does not match. Use the on-screen code or generate a new one.",
    };
  }

  const session = {
    email: challenge.email,
    maskedEmail: challenge.maskedEmail,
    authMethod: "Email OTP",
    signedInAt: new Date().toISOString(),
  };

  writeJson(SESSION_KEY, session);
  clearChallenge();

  return { ok: true, session };
}

export function signInWithPassword(email, password) {
  const normalizedEmail = normalizeEmail(email);

  if (!isValidEmail(normalizedEmail)) {
    return { ok: false, message: "Enter a valid email address to continue." };
  }

  if (String(password).trim().length < 6) {
    return { ok: false, message: "Password should be at least 6 characters for this demo." };
  }

  const session = {
    email: normalizedEmail,
    maskedEmail: maskEmail(normalizedEmail),
    authMethod: "Email + Password",
    signedInAt: new Date().toISOString(),
  };

  writeJson(SESSION_KEY, session);
  clearChallenge();

  return { ok: true, session };
}
