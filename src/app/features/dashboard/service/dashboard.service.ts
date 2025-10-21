import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StatCard, WeeklySales, CategorySales, ProductAlert, ActivePromotion } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor() { }

  // Récupérer les statistiques KPI
  getStatCards(): Observable<StatCard[]> {
    const stats: StatCard[] = [
      {
        title: 'Ventes du jour',
        value: '25 647 FCFA',
        icon: 'pi pi-dollar',
        iconColor: '#3b82f6',
        trend: '+12.5% vs hier',
        trendValue: '+12.5%',
        trendType: 'up'
      },
      {
        title: 'Produits en stock',
        value: 1247,
        icon: 'pi pi-box',
        iconColor: '#10b981',
        trend: '18 en rupture',
        trendValue: '18',
        trendType: 'down'
      },
      {
        title: 'Employés actifs',
        value: '24/32',
        icon: 'pi pi-users',
        iconColor: '#f59e0b',
        trend: '8 en congé',
        trendValue: '8',
        trendType: 'neutral'
      },
      {
        title: 'Clients fidèles',
        value: 2847,
        icon: 'pi pi-user',
        iconColor: '#8b5cf6',
        trend: '+45 cette semaine',
        trendValue: '+45',
        trendType: 'up'
      }
    ];
    return of(stats);
  }

  // Récupérer les données de ventes hebdomadaires
  getWeeklySalesData(): Observable<WeeklySales[]> {
    const salesData: WeeklySales[] = [
      { week: 'Lun', sales: 12500, target: 13000 },
      { week: 'Mar', sales: 15200, target: 13000 },
      { week: 'Mer', sales: 18500, target: 13000 },
      { week: 'Jeu', sales: 14800, target: 13000 },
      { week: 'Ven', sales: 22000, target: 13000 },
      { week: 'Sam', sales: 25800, target: 13000 },
      { week: 'Dim', sales: 19500, target: 13000 }
    ];
    return of(salesData);
  }

  // Récupérer les ventes par catégorie
  getCategorySalesData(): Observable<CategorySales[]> {
    const categoryData: CategorySales[] = [
      { category: 'Alimentaire', percentage: 45, color: '#3b82f6' },
      { category: 'Boissons', percentage: 20, color: '#10b981' },
      { category: 'Produits frais', percentage: 15, color: '#f59e0b' },
      { category: 'Hygiène', percentage: 12, color: '#8b5cf6' },
      { category: 'Autres', percentage: 8, color: '#6b7280' }
    ];
    return of(categoryData);
  }

}