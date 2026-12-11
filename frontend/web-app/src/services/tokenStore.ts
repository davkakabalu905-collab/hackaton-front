/**
 * Conservation du jeton d'accès.
 *
 * DÉCISION À VALIDER AVEC LE BACKEND (mission V3, §10) : le mécanisme de session
 * n'est pas encore arbitré. Par défaut ce module utilise `sessionStorage` :
 *  - le jeton disparaît à la fermeture de l'onglet ;
 *  - aucun mot de passe ni secret n'est jamais stocké côté navigateur ;
 *  - une seule fonction à modifier si le backend retient un cookie HttpOnly.
 *
 * Le jeton n'est jamais journalisé.
 */
const TOKEN_KEY = 'abt.access_token';

let memoryToken: string | null = null;

function safeSession(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export const tokenStore = {
  get(): string | null {
    if (memoryToken) return memoryToken;
    return safeSession()?.getItem(TOKEN_KEY) ?? null;
  },
  set(token: string): void {
    memoryToken = token;
    safeSession()?.setItem(TOKEN_KEY, token);
  },
  clear(): void {
    memoryToken = null;
    safeSession()?.removeItem(TOKEN_KEY);
  },
};
