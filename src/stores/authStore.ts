import { create } from "zustand";
import { AuthResponse } from "../types/api";
import Cookies from "js-cookie";

interface AuthState {
  // состояние
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;

  // функции
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setTokens: (tokens: AuthResponse) => void;
  initFromCookies: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Начальное состояние
  isAuthenticated: false,
  accessToken: null,
  refreshToken: null,
  loading: false,

  // Функции
  login: async (email: string, password: string) => {
    set({ loading: true });

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const response = await fetch(
        "https://rest-test.machineheads.ru/auth/token-generate",
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.ok) {
        const tokens: AuthResponse = await response.json();
        get().setTokens(tokens);
      } else {
        throw new Error("Ошибка авторизации");
      }
    } catch (error) {
      console.error("Ошибка входа:", error);
    } finally {
      set({ loading: false });
    }
  },

  logout: () => {
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");

    set({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  },

  setTokens: (tokens: AuthResponse) => {
    Cookies.set("access_token", tokens.access_token);
    Cookies.set("refresh_token", tokens.refresh_token);

    set({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      isAuthenticated: true,
    });
  },

  initFromCookies: () => {
    const accessToken = Cookies.get("access_token");
    const refreshToken = Cookies.get("refresh_token");

    if (accessToken) {
        set({ accessToken, refreshToken, isAuthenticated: true });
    } else return;
},

}));
