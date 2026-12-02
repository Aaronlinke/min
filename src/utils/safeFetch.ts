export async function fetchJson<T = any>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  const contentType = res.headers.get('content-type') || '';
  const text = await res.text();
  const trimmed = text.trimStart();

  if (trimmed.startsWith('<') || (!contentType.includes('application/json') && !trimmed.startsWith('{') && !trimmed.startsWith('['))) {
    throw new Error(`Expected JSON response from ${typeof input === 'string' ? input : 'API'}, received ${contentType || 'HTML/text'} (HTTP ${res.status})`);
  }

  let data: any;
  try {
    data = trimmed ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Invalid JSON response from server (HTTP ${res.status})`);
  }

  if (!res.ok) {
    throw new Error(data?.error || data?.message || `HTTP error ${res.status}`);
  }

  return data as T;
}

export function safeJsonParse<T = any>(raw: string): T | null {
  try {
    if (!raw || raw.trimStart().startsWith('<')) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
