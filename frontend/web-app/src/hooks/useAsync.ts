import { useCallback, useEffect, useRef, useState } from 'react';

export type AsyncStatus = 'loading' | 'success' | 'error';

export type AsyncResult<T> =
  | { status: 'loading'; data: null; error: null; reload: () => void }
  | { status: 'success'; data: T; error: null; reload: () => void }
  | { status: 'error'; data: null; error: string; reload: () => void };

/**
 * Chargement asynchrone avec états loading / success / error.
 * Le contrôleur d'abandon évite d'écrire un état après démontage.
 */
export function useAsync<T>(loader: (signal: AbortSignal) => Promise<T>, deps: unknown[] = []): AsyncResult<T> {
  const [state, setState] = useState<{ status: AsyncStatus; data: T | null; error: string | null }>({
    status: 'loading',
    data: null,
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    setState({ status: 'loading', data: null, error: null });
    loaderRef
      .current(controller.signal)
      .then((data) => {
        if (alive) setState({ status: 'success', data, error: null });
      })
      .catch((error: unknown) => {
        if (!alive) return;
        if ((error as Error)?.name === 'AbortError') return;
        setState({
          status: 'error',
          data: null,
          error: error instanceof Error ? error.message : 'Une erreur est survenue.',
        });
      });
    return () => {
      alive = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);
  return { ...state, reload } as AsyncResult<T>;
}
