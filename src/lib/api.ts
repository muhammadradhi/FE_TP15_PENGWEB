const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function fetchBackendHello(): Promise<string> {
  const baseUrl = API_URL.replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}/`);
  if (!response.ok) {
    throw new Error(`Backend mengembalikan status HTTP ${response.status}`);
  }
  return response.text();
}

export { API_URL };
