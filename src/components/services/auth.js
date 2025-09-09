// Toggle easily later: set to false when you wire a real API.
const USE_MOCK = true;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// Persist a "session" locally so refresh keeps you logged in (optional)
const KEY = "demo_user";
function saveUser(u) { localStorage.setItem(KEY, JSON.stringify(u)); }
export function loadUser() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}
export function logout() {
  localStorage.removeItem(KEY);
  return Promise.resolve();
}

export async function login(email, password) {
  if (!USE_MOCK) {
    // Real fetch goes here later
    // return fetch("/api/login", { ... });
  }

  await sleep(500);
  if (!/\S+@\S+\.\S+/.test(email)) throw new Error("Enter a valid email.");
  if (password.length < 6) throw new Error("Password must be at least 6 characters.");

  // Pretend success
  const user = { id: 1, name: "Demo User", email, token: "mock-token" };
  saveUser(user);
  return user;
}

export async function signup({ name, email, password }) {
  if (!USE_MOCK) {
    // Real fetch goes here later
    // return fetch("/api/signup", { ... });
  }

  await sleep(600);
  if (!name?.trim()) throw new Error("Please enter your name.");
  if (!/\S+@\S+\.\S+/.test(email)) throw new Error("Enter a valid email.");
  if (password.length < 6) throw new Error("Password must be at least 6 characters.");

  // Pretend success
  const user = { id: 2, name, email, token: "mock-token-new" };
  saveUser(user);
  return user;
}
