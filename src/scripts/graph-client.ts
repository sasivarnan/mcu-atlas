type GraphInfo = { persistent: boolean; watched: string[]; version: number };
export type GraphMode = 'watch' | 'catalog' | 'routes';

export function createGraphClient(watched: string[], mode: GraphMode = 'watch') {
  const worker = new Worker(new URL('./graph.worker.ts', import.meta.url), { type: 'module' });
  const pending = new Map<number, { resolve: (value: unknown) => void; reject: (error: Error) => void }>();
  let nextId = 0;
  let failed = false;

  worker.addEventListener('message', ({ data }) => {
    const item = pending.get(data.id);
    if (!item) return;
    pending.delete(data.id);
    if (data.error) item.reject(new Error(data.error));
    else item.resolve(data.value);
  });
  worker.addEventListener('error', event => {
    failed = true;
    for (const item of pending.values()) item.reject(new Error(event.message || 'Graph worker failed'));
    pending.clear();
  });

  function post<T>(request: Record<string, unknown>) {
    return new Promise<T>((resolve, reject) => {
      if (failed) {
        reject(new Error('Graph worker stopped'));
        return;
      }
      const id = ++nextId;
      pending.set(id, { resolve: value => resolve(value as T), reject });
      worker.postMessage({ id, request });
    });
  }

  const ready = post<GraphInfo>({ type: 'init', watched, mode });
  return {
    ready,
    async query<T>(request: Record<string, unknown>) {
      await ready;
      return post<T>(request);
    },
  };
}
