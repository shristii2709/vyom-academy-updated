// src/lib/api.ts
// Thin fetch wrapper for the Vyom Academy backend.
// All requests use `credentials: "include"` so the JWT cookie set by the
// server is sent on every call. Throws an Error with the server's
// { error: string } message when the response is not ok.

const BASE = "/api";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "Student" | "Trainer";
  interest?: string;
  createdAt?: string;
}

export interface Enrollment {
  id: number;
  courseTitle: string;
  enrolledAt?: string;
  created_at?: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  applyUrl: string;
  createdAt?: string;
  archivedAt?: string;
}

export interface Profile {
  id: number;
  name: string;
  email: string;
  role: "Student" | "Trainer";
  interest: string;
  createdAt: string;
  enrollments: Enrollment[];
  archivedJobs: Job[];
}

export interface CallbackInput {
  name: string;
  phone: string;
  email?: string;
  program?: string;
  preferredTime?: string;
  message?: string;
}
export type CallbackStatus =
  | "New"
  | "Called"
  | "Call Again"
  | "Ask Feedback"
  | "Closed";

export interface CallbackRequest {
  id: number;
  user_id: number | null;
  name: string;
  phone: string;
  email: string;
  program: string;
  preferred_time: string;
  message: string;
  status: CallbackStatus;
  handled_by: number | null;
  handled_by_name: string | null;
  notes: string;
  follow_up_date: string;
  updated_at: string | null;
  created_at: string;
}

export interface Counsellor {
  id: number;
  name: string;
  email: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    },
    credentials: "include"
  });

  let body: unknown = null;
  const text = await res.text();
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }
  }

  if (!res.ok) {
    const message =
      body && typeof body === "object" && "error" in (body as Record<string, unknown>)
        ? String((body as Record<string, unknown>).error)
        : `Request failed (${res.status})`;
    throw new Error(message);
  }

  return body as T;
}

// --- Auth -------------------------------------------------------------------
export const api = {
  register(input: {
    name: string;
    email: string;
    password: string;
    role: "Student" | "Trainer";
    interest?: string;
  }): Promise<{ user: User }> {
    return request("/auth/register", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },

  login(input: { email: string; password: string }): Promise<{ user: User }> {
    return request("/auth/login", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },

  logout(): Promise<{ ok: boolean }> {
    return request("/auth/logout", { method: "POST" });
  },

  me(): Promise<{ user: User }> {
    return request("/auth/me");
  },

  // --- Enrollments ---------------------------------------------------------
  listEnrollments(): Promise<{ enrollments: Enrollment[] }> {
    return request("/enrollments");
  },

  enroll(courseTitle: string): Promise<{ enrolled: boolean; courseTitle: string }> {
    return request("/enrollments", {
      method: "POST",
      body: JSON.stringify({ courseTitle })
    });
  },

  unenroll(courseTitle: string): Promise<{ ok: boolean }> {
    return request(`/enrollments/${encodeURIComponent(courseTitle)}`, {
      method: "DELETE"
    });
  },

  // --- Jobs ----------------------------------------------------------------
  listJobs(): Promise<{ jobs: Job[] }> {
    return request("/jobs");
  },

  postJob(input: Omit<Job, "id" | "createdAt">): Promise<{ job: Job }> {
    return request("/jobs", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },

  archiveJob(id: number): Promise<{ archived: boolean }> {
    return request(`/jobs/${id}/archive`, { method: "POST" });
  },

  unarchiveJob(id: number): Promise<{ ok: boolean }> {
    return request(`/jobs/${id}/archive`, { method: "DELETE" });
  },

  listArchivedJobs(): Promise<{ jobs: Job[] }> {
    return request("/jobs/archived");
  },

    // --- Counsellor call requests (public: works logged in or out) ---------
  requestCallback(input: CallbackInput): Promise<{ ok: boolean; id: number }> {
    return request("/callbacks", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },
  // --- Counsellor accounts + dashboard -------------------------------------
  counsellorRegister(input: {
    name: string;
    email: string;
    password: string;
    secretKey: string;
  }): Promise<{ counsellor: Counsellor }> {
    return request("/counsellor/register", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },

  counsellorLogin(input: {
    email: string;
    password: string;
  }): Promise<{ counsellor: Counsellor }> {
    return request("/counsellor/login", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },

  counsellorLogout(): Promise<{ ok: boolean }> {
    return request("/counsellor/logout", { method: "POST" });
  },

  counsellorMe(): Promise<{ counsellor: Counsellor }> {
    return request("/counsellor/me");
  },

  listCallbacks(): Promise<{ requests: CallbackRequest[] }> {
    return request("/counsellor/requests");
  },

  updateCallback(
    id: number,
    patch: { status?: CallbackStatus; notes?: string; followUpDate?: string }
  ): Promise<{ ok: boolean }> {
    return request(`/counsellor/requests/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch)
    });
  },

  // --- Profile (aggregated) ------------------------------------------------
  getProfile(): Promise<{ profile: Profile }> {
    return request("/profile");
  }
};
