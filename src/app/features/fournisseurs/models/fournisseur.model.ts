// Interface pour les statistiques fournisseurs
export interface FournisseurStats {
  label: string;
  value: string | number;
  icon: string;
  iconColor: string;
  subtitle?: string;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
}

// Interface pour les fournisseurs
export interface Fournisseur {
  id: number;
  nom: string;
  categorie: string;
  email: string;
  telephone: string;
  adresse: string;
  ville: string;
  codePostal: string;
  pays: string;
  siret?: string;
  statut: 'Actif' | 'Inactif' | 'En attente';
  noteQualite?: number;
  totalCommandes?: number;
  montantTotal?: number;
  delaiLivraison?: number; // en jours
  dateCreation: Date;
  contactPrincipal?: string;
}

// Interface pour les catégories de fournisseurs
export interface FournisseurCategory {
  id: number;
  nom: string;
  icon: string;
  couleur: string;
  fournisseursCount: number;
}

// Interface pour les commandes
export interface Commande {
  id: number;
  numero: string;
  fournisseur: string;
  dateCommande: Date;
  dateLivraison?: Date;
  montant: number;
  nbArticles: number;
  statut: 'En attente' | 'Confirmée' | 'En cours' | 'Livrée' | 'Annulée';
  modePaiement?: string;
}

// Interface pour les produits du fournisseur
export interface FournisseurProduct {
  id: number;
  nom: string;
  reference: string;
  prixUnitaire: number;
  quantiteMin: number;
  delaiLivraison: number;
}

// Interface pour l'évaluation du fournisseur
export interface FournisseurEvaluation {
  fournisseurId: number;
  qualiteProduits: number;
  respectDelais: number;
  serviceClient: number;
  rapportQualitePrix: number;
  noteGlobale: number;
  commentaire?: string;
  date: Date;
}