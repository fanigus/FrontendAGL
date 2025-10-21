// Interface pour les statistiques de caisse
export interface CaisseStats {
  label: string;
  value: string | number;
  icon: string;
  iconColor: string;
  subtitle?: string;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
}

// Interface pour les transactions
export interface Transaction {
  id: number;
  numero: string;
  montant: number;
  paymentMethod: string;
  paymentIcon: string;
  date: Date;
  heure: string;
  caissier?: string;
  articles?: number;
  status: 'completed' | 'pending' | 'cancelled';
}

// Interface pour les méthodes de paiement
export interface PaymentMethod {
  id: number;
  name: string;
  icon: string;
  iconColor: string;
  montant: number;
  percentage: number;
  transactions: number;
}

// Interface pour les promotions actives
export interface CaissePromotion {
  id: number;
  name: string;
  product: string;
  discount: string;
  badge: string;
  badgeColor: string;
  price: string;
}

// Interface pour les statistiques de clôture
export interface ClotureStats {
  dateDebut: Date;
  dateFin: Date;
  totalVentes: number;
  totalTransactions: number;
  panieMoyen: number;
  tempsMoyen: string;
}