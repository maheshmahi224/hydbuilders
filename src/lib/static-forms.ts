export type SubmissionResult = {
  ok: true;
  mode: 'supabase' | 'local';
  referenceId: string;
  timestamp: string;
};

export async function submitStaticForm(
  table: string,
  payload: Record<string, unknown>
): Promise<SubmissionResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const timestamp = new Date().toISOString();
  const referenceId = `HB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  if (url && anonKey) {
    try {
      const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${table}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        return { ok: true, mode: 'supabase', referenceId, timestamp };
      }
    } catch {
      // Fall back to local static storage if network/CORS is unavailable
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const key = `hydbuilders_local_${table}`;
      const existing = JSON.parse(window.localStorage.getItem(key) || '[]') as unknown[];
      existing.unshift({ referenceId, timestamp, ...payload });
      window.localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
    } catch {
      // Ignore storage quota errors
    }
  }

  return { ok: true, mode: 'local', referenceId, timestamp };
}

export function getLocalSubmissions<T = Record<string, unknown>>(table: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`hydbuilders_local_${table}`);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}
