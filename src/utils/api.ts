import { useAuthStore } from "../stores/authStore";

const BASE_URL = "https://rest-test.machineheads.ru";

export default async function apiRequest(url: string, options: RequestInit = {}) {
    const authStore = useAuthStore.getState();
    
    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${authStore.accessToken}`
    }

    const response = await fetch(`${BASE_URL}${url}`, {
        ...options,
        headers
    });

    // Если 401 - пробуем обновить токен
  if (response.status === 401) {
    const refreshed = await refreshToken();
    if (refreshed) {
      // Повторяем исходный запрос с новым токеном
      return apiRequest(url, options);
    } else {
      // Не удалось обновить - выход
      authStore.logout();
      throw new Error('Unauthorized');
    }
  }

  return response;
};

async function refreshToken(): Promise<boolean> {
    const authStore = useAuthStore.getState();
    
    try {
      const formData = new FormData();
      formData.append('refresh_token', authStore.refreshToken || '');
      
      const response = await fetch(`${BASE_URL}/auth/token-refresh`, {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        const tokens = await response.json();
        authStore.setTokens(tokens);
        return true;
      }
    } catch (error) {
      console.error('Ошибка обновления токена:', error);
    }
    
    return false;
  }