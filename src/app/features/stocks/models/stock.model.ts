// Interface pour les statistiques de stock
export interface StockStats {
  label: string;
  value: string | number;
  icon: string;
  iconColor: string;
  subtitle?: string;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
}

// Interface pour les produits
export interface Product {
  id: number;
  nom: string;
  categorie: string;
  quantite: number;
  seuil: number;
  prix: number;
  fournisseur: string;
  statut: 'En stock' | 'Stock faible' | 'Rupture';
  dateExpiration?: Date;
  image?: string;
  sku?: string;
}

// Interface pour les catégories
export interface Category {
  id: number;
  nom: string;
  icon: string;
  couleur: string;
  produitsCount: number;
}

// Interface pour l'historique des mouvements
export interface StockMovement {
  id: number;
  produit: string;
  type: 'Entrée' | 'Sortie' | 'Ajustement' | 'Retour';
  quantite: number;
  date: Date;
  utilisateur: string;
  raison?: string;
}

// Interface pour les alertes
export interface StockAlert {
  id: number;
  produit: string;
  categorie: string;
  quantiteActuelle: number;
  seuil: number;
  type: 'rupture' | 'faible' | 'perime';
  priorite: 'high' | 'medium' | 'low';
}