// In-memory stub replacing @vercel/blob for the AI Studio Node.js runtime.
// Data stored here is ephemeral and cleared when the container restarts.

interface BlobEntry {
  pathname: string;
  url: string;
  contentType: string;
  data: Buffer;
}

const store = new Map<string, BlobEntry>();

export async function list(options?: { prefix?: string }): Promise<{
  blobs: Array<{ pathname: string; url: string }>;
}> {
  const prefix = options?.prefix ?? '';
  const blobs: Array<{ pathname: string; url: string }> = [];
  for (const entry of store.values()) {
    if (!prefix || entry.pathname.startsWith(prefix)) {
      blobs.push({ pathname: entry.pathname, url: entry.url });
    }
  }
  return { blobs };
}

export async function get(
  urlOrPathname: string,
  _options?: { access?: string },
): Promise<{ stream: ReadableStream<Uint8Array>; contentType: string } | null> {
  const key = urlOrPathname.startsWith('memory://')
    ? urlOrPathname.slice('memory://'.length)
    : urlOrPathname;
  const entry = store.get(key);
  if (!entry) return null;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new Uint8Array(entry.data));
      controller.close();
    },
  });
  return { stream, contentType: entry.contentType };
}

export async function put(
  pathname: string,
  body: string | Buffer | Uint8Array,
  options?: { access?: string; allowOverwrite?: boolean; contentType?: string },
): Promise<{ pathname: string; url: string }> {
  const data = Buffer.isBuffer(body)
    ? body
    : typeof body === 'string'
      ? Buffer.from(body, 'utf-8')
      : Buffer.from(body);
  const url = `memory://${pathname}`;
  store.set(pathname, {
    pathname,
    url,
    contentType: options?.contentType || 'application/octet-stream',
    data,
  });
  return { pathname, url };
}
