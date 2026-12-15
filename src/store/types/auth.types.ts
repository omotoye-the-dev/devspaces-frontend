import type { AuthUser } from "@/features/auth/types/auth.types";

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuth: (
    token: string,
    refreshTokenOrUser?: string | AuthUser | null,
    maybeUser?: AuthUser,
  ) => void;
  setUser: (user: AuthUser | null) => void;
  setTokens: (token: string, refreshToken?: string | null) => void;
  logout: () => void;
}
