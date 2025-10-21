import { Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { DashboardService } from '../service/dashboard.service';
import { StatCard, WeeklySales, CategorySales, ProductAlert, ActivePromotion } from '../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  // 📊 Cartes de statistiques (KPI)
  statCards: StatCard[] = [ ];

  // ⚠️ Produits en rupture ou stock faible
  productAlerts: ProductAlert[] = [];

  // 🏷️ Promotions actives
  activePromotions: ActivePromotion[] = [];

  // 📈 Données du graphique des ventes hebdomadaires
  salesChartData: ChartData<'line'> = {
    labels: [],
    datasets: []
  };

  // ⚙️ Options du graphique
  salesChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => value + ' FCFA'
        }
      }
    }
  };


  // Configuration du graphique des ventes par catégorie
 categoryChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: []
    }]
  };

  categoryChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Charger les cartes statistiques
    this.dashboardService.getStatCards().subscribe(stats => {
      this.statCards = stats;
    });

    // Charger les données de ventes hebdomadaires
    this.dashboardService.getWeeklySalesData().subscribe(data => {
      this.salesChartData = {
        labels: data.map(d => d.week),
        datasets: [
          {
            label: 'Ventes',
            data: data.map(d => d.sales),
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Objectif',
            data: data.map(d => d.target),
            borderColor: '#94a3b8',
            backgroundColor: 'transparent',
            borderDash: [5, 5],
            tension: 0
          }
        ]
      };
    });

    // Charger les données de ventes par catégorie
    this.dashboardService.getCategorySalesData().subscribe(data => {
      this.categoryChartData = {
        labels: data.map(d => d.category),
        datasets: [
          {
            data: data.map(d => d.percentage),
            backgroundColor: data.map(d => d.color),
            borderWidth: 0
          }
        ]
      };
    });
  }

  getStatusSeverity(status: string): string {
    switch (status) {
      case 'rupture':
        return 'danger';
      case 'faible':
        return 'warning';
      default:
        return 'success';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'rupture':
        return 'Rupture';
      case 'faible':
        return 'Stock faible';
      default:
        return 'Normal';
    }
  }
}