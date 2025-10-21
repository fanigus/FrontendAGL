import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RHStats, Employee, Department, CongeRequest, Planning } from '../models/rh.model';

@Injectable({
  providedIn: 'root'
})
export class RHService {

  constructor() { }

  // Récupérer les statistiques RH
  getRHStats(): Observable<RHStats[]> {
    const stats: RHStats[] = [
      {
        label: 'Total employés',
        value: 32,
        icon: 'pi pi-users',
        iconColor: '#3b82f6',
        subtitle: 'Effectif total',
        trendType: 'neutral'
      },
      {
        label: 'Présents',
        value: 24,
        icon: 'pi pi-check-circle',
        iconColor: '#10b981',
        subtitle: 'Aujourd\'hui',
        trendType: 'up'
      },
      {
        label: 'En congé',
        value: 8,
        icon: 'pi pi-calendar',
        iconColor: '#f59e0b',
        subtitle: 'Cette semaine',
        trendType: 'neutral'
      },
      {
        label: 'Heures travaillées',
        value: 1247,
        icon: 'pi pi-clock',
        iconColor: '#8b5cf6',
        subtitle: 'Ce mois-ci',
        trendType: 'up'
      }
    ];
    return of(stats);
  }

  // Récupérer tous les employés
  getEmployees(): Observable<Employee[]> {
    const employees: Employee[] = [
      {
        id: 1,
        nom: 'Leblanc',
        prenom: 'Marie',
        email: 'marie.l@supermarche.fr',
        telephone: '06 12 34 56 78',
        poste: 'Caissière',
        departement: 'Caisse',
        dateEmbauche: new Date('2020-03-15'),
        statut: 'Présent',
        heuresTravaillees: 152,
        initiales: 'ML',
        couleurAvatar: '#3b82f6'
      },
      {
        id: 2,
        nom: 'Dupont',
        prenom: 'Jean',
        email: 'jean.d@supermarche.fr',
        telephone: '06 23 45 67 89',
        poste: 'Chef de rayon',
        departement: 'Épicerie',
        dateEmbauche: new Date('2018-06-20'),
        statut: 'Présent',
        heuresTravaillees: 160,
        initiales: 'JD',
        couleurAvatar: '#10b981'
      },
      {
        id: 3,
        nom: 'Martin',
        prenom: 'Sophie',
        email: 'sophie.m@supermarche.fr',
        telephone: '06 34 56 78 90',
        poste: 'Responsable RH',
        departement: 'Administration',
        dateEmbauche: new Date('2019-01-10'),
        statut: 'Présent',
        heuresTravaillees: 155,
        initiales: 'SM',
        couleurAvatar: '#f59e0b'
      },
      {
        id: 4,
        nom: 'Bernard',
        prenom: 'Luc',
        email: 'luc.b@supermarche.fr',
        telephone: '06 45 67 89 01',
        poste: 'Magasinier',
        departement: 'Logistique',
        dateEmbauche: new Date('2021-09-05'),
        statut: 'En congé',
        heuresTravaillees: 0,
        initiales: 'LB',
        couleurAvatar: '#8b5cf6'
      },
      {
        id: 5,
        nom: 'Petit',
        prenom: 'Claire',
        email: 'claire.p@supermarche.fr',
        telephone: '06 56 78 90 12',
        poste: 'Vendeuse',
        departement: 'Rayon frais',
        dateEmbauche: new Date('2022-02-14'),
        statut: 'Présent',
        heuresTravaillees: 148,
        initiales: 'CP',
        couleurAvatar: '#ec4899'
      },
      {
        id: 6,
        nom: 'Robert',
        prenom: 'Pierre',
        email: 'pierre.r@supermarche.fr',
        telephone: '06 67 89 01 23',
        poste: 'Directeur',
        departement: 'Direction',
        dateEmbauche: new Date('2015-04-01'),
        statut: 'Présent',
        heuresTravaillees: 165,
        initiales: 'PR',
        couleurAvatar: '#ef4444'
      },
      {
        id: 7,
        nom: 'Richard',
        prenom: 'Anne',
        email: 'anne.r@supermarche.fr',
        telephone: '06 78 90 12 34',
        poste: 'Caissière',
        departement: 'Caisse',
        dateEmbauche: new Date('2021-11-20'),
        statut: 'En congé',
        heuresTravaillees: 0,
        initiales: 'AR',
        couleurAvatar: '#06b6d4'
      },
      {
        id: 8,
        nom: 'Moreau',
        prenom: 'Thomas',
        email: 'thomas.m@supermarche.fr',
        telephone: '06 89 01 23 45',
        poste: 'Boucher',
        departement: 'Boucherie',
        dateEmbauche: new Date('2020-07-15'),
        statut: 'Présent',
        heuresTravaillees: 158,
        initiales: 'TM',
        couleurAvatar: '#84cc16'
      }
    ];
    return of(employees);
  }

  // Récupérer les départements
  getDepartments(): Observable<Department[]> {
    const departments: Department[] = [
      { id: 1, nom: 'Tous les départements', icon: 'pi pi-list', couleur: '#6b7280', employesCount: 32 },
      { id: 2, nom: 'Caisse', icon: 'pi pi-credit-card', couleur: '#3b82f6', employesCount: 8, responsable: 'Marie Leblanc' },
      { id: 3, nom: 'Épicerie', icon: 'pi pi-shopping-cart', couleur: '#10b981', employesCount: 6, responsable: 'Jean Dupont' },
      { id: 4, nom: 'Rayon frais', icon: 'pi pi-box', couleur: '#f59e0b', employesCount: 5 },
      { id: 5, nom: 'Boucherie', icon: 'pi pi-heart', couleur: '#ef4444', employesCount: 3 },
      { id: 6, nom: 'Logistique', icon: 'pi pi-truck', couleur: '#8b5cf6', employesCount: 4 },
      { id: 7, nom: 'Administration', icon: 'pi pi-briefcase', couleur: '#ec4899', employesCount: 4 },
      { id: 8, nom: 'Direction', icon: 'pi pi-star', couleur: '#06b6d4', employesCount: 2 }
    ];
    return of(departments);
  }

  // Récupérer les demandes de congé
  getCongeRequests(): Observable<CongeRequest[]> {
    const now = new Date();
    const requests: CongeRequest[] = [
      {
        id: 1,
        employe: 'Luc Bernard',
        type: 'Congé payé',
        dateDebut: new Date(now.getFullYear(), now.getMonth(), 20),
        dateFin: new Date(now.getFullYear(), now.getMonth(), 25),
        nbJours: 5,
        statut: 'Approuvé',
        motif: 'Vacances familiales'
      },
      {
        id: 2,
        employe: 'Anne Richard',
        type: 'RTT',
        dateDebut: new Date(now.getFullYear(), now.getMonth(), 18),
        dateFin: new Date(now.getFullYear(), now.getMonth(), 19),
        nbJours: 2,
        statut: 'Approuvé',
        motif: 'Pont'
      },
      {
        id: 3,
        employe: 'Claire Petit',
        type: 'Congé payé',
        dateDebut: new Date(now.getFullYear(), now.getMonth() + 1, 5),
        dateFin: new Date(now.getFullYear(), now.getMonth() + 1, 12),
        nbJours: 7,
        statut: 'En attente',
        motif: 'Voyage'
      },
      {
        id: 4,
        employe: 'Thomas Moreau',
        type: 'Congé maladie',
        dateDebut: new Date(now.getFullYear(), now.getMonth(), 15),
        dateFin: new Date(now.getFullYear(), now.getMonth(), 17),
        nbJours: 3,
        statut: 'Approuvé',
        motif: 'Arrêt maladie'
      }
    ];
    return of(requests);
  }

  // Récupérer le planning
  getPlanning(): Observable<Planning[]> {
    const planning: Planning[] = [
      { id: 1, employe: 'Marie Leblanc', poste: 'Caissière', jour: 'Lundi', heureDebut: '09:00', heureFin: '17:00', duree: 8 },
      { id: 2, employe: 'Jean Dupont', poste: 'Chef de rayon', jour: 'Lundi', heureDebut: '08:00', heureFin: '16:00', duree: 8 },
      { id: 3, employe: 'Sophie Martin', poste: 'Responsable RH', jour: 'Lundi', heureDebut: '09:00', heureFin: '18:00', duree: 9 },
      { id: 4, employe: 'Claire Petit', poste: 'Vendeuse', jour: 'Lundi', heureDebut: '10:00', heureFin: '18:00', duree: 8 },
      { id: 5, employe: 'Pierre Robert', poste: 'Directeur', jour: 'Lundi', heureDebut: '08:00', heureFin: '17:00', duree: 9 },
      { id: 6, employe: 'Thomas Moreau', poste: 'Boucher', jour: 'Lundi', heureDebut: '07:00', heureFin: '15:00', duree: 8 }
    ];
    return of(planning);
  }

  // Ajouter un employé
  addEmployee(employee: Employee): Observable<boolean> {
    return of(true);
  }

  // Mettre à jour un employé
  updateEmployee(employee: Employee): Observable<boolean> {
    return of(true);
  }

  // Supprimer un employé
  deleteEmployee(id: number): Observable<boolean> {
    return of(true);
  }

  // Approuver/Refuser une demande de congé
  updateCongeRequest(id: number, statut: 'Approuvé' | 'Refusé'): Observable<boolean> {
    return of(true);
  }
}