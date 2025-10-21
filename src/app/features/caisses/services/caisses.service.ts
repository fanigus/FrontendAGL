import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CaisseStats, Transaction, PaymentMethod, CaissePromotion, ClotureStats } from '../models/caisse.model';

@Injectable({
  providedIn: 'root'
})
export class CaisseService {

  constructor() { }

  // Récupérer les statistiques de caisse
  getCaisseStats(): Observable<CaisseStats[]> {
    const stats: CaisseStats[] = [
      {
        label: 'CA du jour',
        value: '250 647 FCFA',
        icon: 'pi pi-dollar',
        iconColor: '#3b82f6',
        subtitle: '+12.5% vs hier',
        trend: '+12.5%',
        trendType: 'up'
      },
      {
        label: 'Transactions',
        value: 847,
        icon: 'pi pi-shopping-cart',
        iconColor: '#10b981',
        subtitle: 'Depuis ce matin',
        trend: 'Depuis ce matin',
        trendType: 'neutral'
      },
      {
        label: 'Panier moyen',
        value: '16 000 FCFA',
        icon: 'pi pi-chart-line',
        iconColor: '#f59e0b',
        subtitle: '+3.2%',
        trend: '+3.2%',
        trendType: 'up'
      },
      {
        label: 'Temps moyen',
        value: '4:32',
        icon: 'pi pi-clock',
        iconColor: '#8b5cf6',
        subtitle: 'Par transaction',
        trend: 'Par transaction',
        trendType: 'neutral'
      }
    ];
    return of(stats);
  }

  // Récupérer les transactions
  getTransactions(): Observable<Transaction[]> {
    const now = new Date();
    const transactions: Transaction[] = [
      {
        id: 1,
        numero: 'T2024-001847',
        montant: 52.45,
        paymentMethod: 'Carte bancaire',
        paymentIcon: 'pi pi-credit-card',
        date: now,
        heure: '14:32',
        caissier: 'Marie Leblanc',
        articles: 8,
        status: 'completed'
      },
      {
        id: 2,
        numero: 'T2024-001846',
        montant: 28.90,
        paymentMethod: 'Espèces',
        paymentIcon: 'pi pi-money-bill',
        date: now,
        heure: '14:28',
        caissier: 'Marie Leblanc',
        articles: 5,
        status: 'completed'
      },
      {
        id: 3,
        numero: 'T2024-001845',
        montant: 105.20,
        paymentMethod: 'Carte bancaire',
        paymentIcon: 'pi pi-credit-card',
        date: now,
        heure: '14:25',
        caissier: 'Jean Dupont',
        articles: 15,
        status: 'completed'
      },
      {
        id: 4,
        numero: 'T2024-001844',
        montant: 35.60,
        paymentMethod: 'Mobile',
        paymentIcon: 'pi pi-mobile',
        date: now,
        heure: '14:20',
        caissier: 'Marie Leblanc',
        articles: 6,
        status: 'completed'
      },
      {
        id: 5,
        numero: 'T2024-001843',
        montant: 78.30,
        paymentMethod: 'Espèces',
        paymentIcon: 'pi pi-money-bill',
        date: now,
        heure: '14:15',
        caissier: 'Jean Dupont',
        articles: 12,
        status: 'completed'
      },
      {
        id: 6,
        numero: 'T2024-001842',
        montant: 42.80,
        paymentMethod: 'Carte bancaire',
        paymentIcon: 'pi pi-credit-card',
        date: now,
        heure: '14:10',
        caissier: 'Marie Leblanc',
        articles: 9,
        status: 'completed'
      }
    ];
    return of(transactions);
  }

  // Récupérer les méthodes de paiement
  getPaymentMethods(): Observable<PaymentMethod[]> {
    const methods: PaymentMethod[] = [
      {
        id: 1,
        name: 'Carte bancaire',
        icon: 'pi pi-credit-card',
        iconColor: '#3b82f6',
        montant: 18450,
        percentage: 68.7,
        transactions: 582
      },
      {
        id: 2,
        name: 'Espèces',
        icon: 'pi pi-money-bill',
        iconColor: '#10b981',
        montant: 5847,
        percentage: 21.8,
        transactions: 198
      },
      {
        id: 3,
        name: 'Paiement mobile',
        icon: 'pi pi-mobile',
        iconColor: '#8b5cf6',
        montant: 1350,
        percentage: 5.0,
        transactions: 45
      }
    ];
    return of(methods);
  }

  // Récupérer les statistiques de clôture
  getClotureStats(): Observable<ClotureStats> {
    const stats: ClotureStats = {
      dateDebut: new Date(new Date().setHours(8, 0, 0, 0)),
      dateFin: new Date(),
      totalVentes: 25647,
      totalTransactions: 847,
      panieMoyen: 47.80,
      tempsMoyen: '4:32'
    };
    return of(stats);
  }

  // Clôturer la caisse
  cloturerCaisse(): Observable<boolean> {
    // Simuler une clôture de caisse
    return of(true);
  }
}