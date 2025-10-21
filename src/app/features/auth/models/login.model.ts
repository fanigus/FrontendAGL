// Interface pour les identifiants de connexion
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// Interface pour l'utilisateur connecté
export interface User {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: 'Administrateur' | 'Manager' | 'Employé';
  avatar?: string;
  initiales?: string;
  couleurAvatar?: string;
}

// Interface pour la réponse d'authentification
export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
}