export function getToken() {
  return localStorage.getItem('token')
}

export function getUserInfo() {
  return JSON.parse(localStorage.getItem('user') || '{}')
}

export function isAdmin() {
  return getUserInfo().role === 'admin'
}