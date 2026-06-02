// Mock client-side auth. Swap for a real session/token check when wiring a backend.
const KEY = 'dapp_authed'

export function isAuthed(): boolean {
  return localStorage.getItem(KEY) === '1'
}

export function login(): void {
  localStorage.setItem(KEY, '1')
}

export function logout(): void {
  localStorage.removeItem(KEY)
}
