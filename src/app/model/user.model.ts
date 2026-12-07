export type Role = 'admin' | 'client';

export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  role: Role;
}

/** Utilisateur connecté (on ne garde jamais le mot de passe en mémoire) */
export type SessionUser = Omit<User, 'password'>;
