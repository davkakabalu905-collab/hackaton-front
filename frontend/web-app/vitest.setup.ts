import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Le nettoyage automatique n'est pas actif sans `globals: true`.
afterEach(() => cleanup());
