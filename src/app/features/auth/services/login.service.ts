import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LoginCredentials, User, AuthResponse } from '../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  // Utilisateurs mockés pour la démo
  private mockUsers: { email: string; password: string; user: User }[] = [
    {
      email: 'admin@supermarche.fr',
      password: 'admin123',
      user: {
        id: 1,
        email: 'admin@supermarche.fr',
        nom: 'Dupont',
        prenom: 'Marie',
        role: 'Administrateur',
        initiales: 'MD',
        couleurAvatar: '#3b82f6'
      }
    },
    {
      email: 'manager@supermarche.fr',
      password: 'manager123',
      user: {
        id: 2,
        email: 'manager@supermarche.fr',
        nom: 'Martin',
        prenom: 'Jean',
        role: 'Manager',
        initiales: 'JM',
        couleurAvatar: '#10b981'
      }
    },
    {
      email: 'employe@supermarche.fr',
      password: 'employe123',
      user: {
        id: 3,
        email: 'employe@supermarche.fr',
        nom: 'Petit',
        prenom: 'Sophie',
        role: 'Employé',
        initiales: 'SP',
        couleurAvatar: '#f59e0b'
      }
    }
  ];

  constructor(private router: Router) {
    // Vérifier si un utilisateur est déjà connecté au chargement
    this.checkStoredUser();
  }

  // Vérifier si un utilisateur est stocké
  private checkStoredUser(): void {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  // Connexion
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Simuler un délai de requête réseau
    return of(this.authenticateUser(credentials)).pipe(delay(1000));
  }

  // Authentifier l'utilisateur
  private authenticateUser(credentials: LoginCredentials): AuthResponse {
    const mockUser = this.mockUsers.find(
      u => u.email === credentials.email && u.password === credentials.password
    );

    if (mockUser) {
      // Stocker l'utilisateur
      this.currentUserSubject.next(mockUser.user);
      localStorage.setItem('currentUser', JSON.stringify(mockUser.user));
      
      // Simuler un token
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('authToken', token);

      return {
        success: true,
        user: mockUser.user,
        token: token,
        message: 'Connexion réussie'
      };
    } else {
      return {
        success: false,
        message: 'Email ou mot de passe incorrect'
      };
    }
  }

  // Déconnexion
  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }

  // Obtenir l'utilisateur actuel
  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    // return this.currentUserSubject.value !== null;
    return false;
  }

  // Obtenir le token
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
}