const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    // Tenta pegar a mensagem do backend (ExceptionFilter)
    const message = errorData.message || 'Erro ao realizar a requisição';
    throw new Error(typeof message === 'object' ? JSON.stringify(message) : message);
  }

  // Se o status for 204 (No Content), retorna vazio
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}
