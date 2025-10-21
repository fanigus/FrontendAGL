// Interface pour les statistiques KPI
export interface StatCard {
  title: string;
  value: string | number;
  icon: string;
  iconColor: string;
  trend?: string;
  trendValue?: string;
  trendType?: 'up' | 'down' | 'neutral';
}

// Interface pour les données de ventes hebdomadaires
export interface WeeklySales {
  week: string;
  sales: number;
  target: number;
}

// Interface pour les ventes par catégorie
export interface CategorySales {
  category: string;
  percentage: number;
  color: string;
}

// Interface pour les produits en rupture
export interface ProductAlert {
  id: number;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  status: 'rupture' | 'faible' | 'normal';
}

// Interface pour les promotions actives
export interface ActivePromotion {
  id: number;
  name: string;
  discount: string;
  badge: string;
  badgeColor: string;
}