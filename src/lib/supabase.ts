export type SupabaseConfigStatus = {
  configured: boolean;
  url?: string;
};

export function getSupabaseStatus(): SupabaseConfigStatus {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) {
    return { configured: false };
  }
  return { configured: true, url };
}

export async function supabaseInsert<T extends Record<string, unknown>>(
  table: string,
  row: T
): Promise<{ ok: true; data: unknown } | { ok: false; configured: boolean; error: string }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return {
      ok: false,
      configured: false,
      error: 'Database integration is not configured in this environment.',
    };
  }

  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify(row),
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text();
      return { ok: false, configured: true, error: text || `Database error (${res.status})` };
    }

    const data = await res.json();
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      configured: true,
      error: err instanceof Error ? err.message : 'Unexpected database error',
    };
  }
}

export async function supabaseSelect<T = Record<string, unknown>>(
  table: string,
  query = 'select=*&order=created_at.desc&limit=50'
): Promise<{ ok: true; data: T[] } | { ok: false; configured: boolean; error: string }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return {
      ok: false,
      configured: false,
      error: 'Database integration is not configured in this environment.',
    };
  }

  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${table}?${query}`, {
      method: 'GET',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text();
      return { ok: false, configured: true, error: text || `Database error (${res.status})` };
    }

    const data = (await res.json()) as T[];
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      configured: true,
      error: err instanceof Error ? err.message : 'Unexpected database error',
    };
  }
}
