const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export interface BackendItem {
  name?: string | null;
  Umur?: number | null;
  description?: string | null;
  price?: number | null;
}

export interface WarehouseApiItem extends BackendItem {
  id: number;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  username?: string;
  role?: string;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}

export function setToken(token: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem("access_token", token);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("access_token");
}

async function apiFetch(path: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    clearToken();
  }

  return res;
}

export async function loginApi(username: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Login gagal");
  if (data.access_token) {
    setToken(data.access_token);
  }
  return data;
}

export async function fetchItemsApi(): Promise<WarehouseApiItem[]> {
  const res = await apiFetch("/items");
  if (!res.ok) throw new Error("Gagal mengambil data item");
  const raw: Record<string, BackendItem> = await res.json();
  return Object.entries(raw).map(([id, item]) => ({
    id: Number(id),
    ...item,
  }));
}

export async function createItemApi(id: number, payload: BackendItem) {
  const res = await apiFetch(`/items/${id}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Gagal menambah item");
  return data;
}

export async function updateItemApi(id: number, payload: BackendItem) {
  const res = await apiFetch(`/items/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Gagal mengupdate item");
  return data;
}

export async function deleteItemApi(id: number) {
  const res = await apiFetch(`/items/${id}`, {
    method: "DELETE",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Gagal menghapus item");
  return data;
}
