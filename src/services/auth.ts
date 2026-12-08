import type { CompanyUser } from "../types/auth";
import { authFetch } from "../services/http.ts";

const API_URL = import.meta.env.VITE_API_URL;

export type LoginResponse = { token: string; user: CompanyUser };

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  let res: Response;

  try {
    res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new Error("Não foi possível conectar ao servidor.");
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? "Não foi possível entrar. Tente novamente.");
  }

  return res.json();
}

export async function fetchMe(): Promise<CompanyUser> {
  const res = await authFetch("/me");
  if (!res.ok) throw new Error(`Erro ${res.status} ao validar a sessão`);
  return res.json();
}