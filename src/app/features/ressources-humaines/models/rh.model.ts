// Interface pour les statistiques RH
export interface RHStats {
  label: string;
  value: string | number;
  icon: string;
  iconColor: string;
  subtitle?: string;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
}

// Interface pour les employés
export interface Employee {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  poste: string;
  departement: string;
  dateEmbauche: Date;
  salaire?: number;
  statut: 'Présent' | 'En congé' | 'Absent' | 'Arrêt maladie';
  heuresTravaillees?: number;
  avatar?: string;
  initiales?: string;
  couleurAvatar?: string;
}

// Interface pour les départements
export interface Department {
  id: number;
  nom: string;
  icon: string;
  couleur: string;
  employesCount: number;
  responsable?: string;
}

// Interface pour les demandes de congé
export interface CongeRequest {
  id: number;
  employe: string;
  type: 'Congé payé' | 'RTT' | 'Congé maladie' | 'Congé sans solde';
  dateDebut: Date;
  dateFin: Date;
  nbJours: number;
  statut: 'En attente' | 'Approuvé' | 'Refusé';
  motif?: string;
}

// Interface pour le planning
export interface Planning {
  id: number;
  employe: string;
  poste: string;
  jour: string;
  heureDebut: string;
  heureFin: string;
  duree: number;
}

// Interface pour les présences
export interface Presence {
  id: number;
  employe: string;
  date: Date;
  heureArrivee: string;
  heureDepart?: string;
  statut: 'Présent' | 'En retard' | 'Absent';
}