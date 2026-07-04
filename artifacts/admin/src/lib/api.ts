const BASE = "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  auth: {
    me: () => request<{ isAdmin: boolean }>("/auth/me"),
    login: (password: string) =>
      request<{ success: boolean }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      }),
    logout: () =>
      request<{ success: boolean }>("/auth/logout", { method: "POST" }),
  },

  profile: {
    get: () => request<Record<string, unknown>>("/admin/profile"),
    update: (data: Record<string, unknown>) =>
      request<Record<string, unknown>>("/admin/profile", {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },

  projects: {
    list: () => request<unknown[]>("/admin/projects"),
    create: (data: Record<string, unknown>) =>
      request<unknown>("/admin/projects", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: number, data: Record<string, unknown>) =>
      request<unknown>(`/admin/projects/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      request<unknown>(`/admin/projects/${id}`, { method: "DELETE" }),
  },

  certificates: {
    list: () => request<unknown[]>("/admin/certificates"),
    create: (data: Record<string, unknown>) =>
      request<unknown>("/admin/certificates", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: number, data: Record<string, unknown>) =>
      request<unknown>(`/admin/certificates/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      request<unknown>(`/admin/certificates/${id}`, { method: "DELETE" }),
  },

  experience: {
    list: () => request<unknown[]>("/admin/experience"),
    create: (data: Record<string, unknown>) =>
      request<unknown>("/admin/experience", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: number, data: Record<string, unknown>) =>
      request<unknown>(`/admin/experience/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      request<unknown>(`/admin/experience/${id}`, { method: "DELETE" }),
  },

  achievements: {
    list: () => request<unknown[]>("/admin/achievements"),
    create: (data: Record<string, unknown>) =>
      request<unknown>("/admin/achievements", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: number, data: Record<string, unknown>) =>
      request<unknown>(`/admin/achievements/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      request<unknown>(`/admin/achievements/${id}`, { method: "DELETE" }),
  },

  skills: {
    list: () => request<unknown[]>("/admin/skills"),
    create: (data: Record<string, unknown>) =>
      request<unknown>("/admin/skills", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: number, data: Record<string, unknown>) =>
      request<unknown>(`/admin/skills/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      request<unknown>(`/admin/skills/${id}`, { method: "DELETE" }),
  },

  settings: {
    get: () => request<Record<string, string>>("/admin/settings"),
    update: (data: Record<string, string>) =>
      request<{ success: boolean }>("/admin/settings", {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },

  upload: {
    requestUrl: (meta: { name: string; size: number; contentType: string }) =>
      request<{ uploadURL: string; objectPath: string }>(
        "/admin/upload-url",
        {
          method: "POST",
          body: JSON.stringify(meta),
        }
      ),
  },
};

export async function uploadFile(file: File): Promise<string> {
  const { uploadURL, objectPath } = await api.upload.requestUrl({
    name: file.name,
    size: file.size,
    contentType: file.type,
  });

  await fetch(uploadURL, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type },
  });

  return `/api/storage/objects/${objectPath}`;
}
