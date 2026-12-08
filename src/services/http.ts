import { useAuthStore } from "../store/useAuthStore";

const API_URL = import.meta.env.VITE_API_URL;

export async function authFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const token = useAuthStore.getState().token;

  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch {
    throw new Error("Não foi possível conectar ao servidor.");
  }

  if (res.status === 401 && token) {
    useAuthStore.getState().logout();
    throw new Error("Sessão expirada. Entre novamente.");
  }

  return res;
}