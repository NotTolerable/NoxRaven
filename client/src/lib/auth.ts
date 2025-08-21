// Simple client-side authentication state management
// In production, use proper JWT tokens and secure storage

const AUTH_KEY = "noxraven_admin_logged_in";

export function isLoggedIn(): boolean {
  return localStorage.getItem(AUTH_KEY) === "true";
}

export function setIsLoggedIn(loggedIn: boolean): void {
  if (loggedIn) {
    localStorage.setItem(AUTH_KEY, "true");
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
}
