export const API_BASE_URL = 'http://localhost:8084/blazing-store';

export function apiUrl(endpoint: string): string {
  return `${API_BASE_URL}${endpoint}`;
}
