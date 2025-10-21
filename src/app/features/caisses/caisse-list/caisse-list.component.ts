import { Component, OnInit } from '@angular/core';
import { CaisseService } from '../services/caisses.service';
import { CaisseStats, Transaction, PaymentMethod, CaissePromotion } from '../models/caisse.model';
import { MessageService, ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-caisse-list',
  templateUrl: './caisse-list.component.html',
  styleUrls: ['./caisse-list.component.scss'],
  providers: [MessageService, ConfirmationService]
})
export class CaisseListComponent implements OnInit {
  stats: CaisseStats[] = [];
  transaction: Transaction[] = [];
  paymentMethods: PaymentMethod[] = [];
  promotions: CaissePromotion[] = [];

  displayClotureDialog: boolean = false;
  transactions = [
    { id: 'T1245', time: '14:32', items: 8, amount: 47.8, method: 'CB', cashier: 'Marie L.' },
    { id: 'T1244', time: '14:28', items: 3, amount: 12.5, method: 'Espèces', cashier: 'Jean D.' },
    { id: 'T1243', time: '14:25', items: 15, amount: 89.9, method: 'CB', cashier: 'Sophie M.' },
    { id: 'T1242', time: '14:20', items: 5, amount: 23.45, method: 'Mobile', cashier: 'Marie L.' },
    { id: 'T1241', time: '14:15', items: 12, amount: 67.3, method: 'CB', cashier: 'Jean D.' },
    { id: 'T1240', time: '14:10', items: 6, amount: 34.2, method: 'Espèces', cashier: 'Sophie M.' },
    { id: 'T1239', time: '14:05', items: 9, amount: 56.75, method: 'CB', cashier: 'Marie L.' }
  ];

  constructor(
    private caisseService: CaisseService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.loadCaisseData();
  }

  loadCaisseData(): void {
    // Charger les statistiques
    this.caisseService.getCaisseStats().subscribe(stats => {
      this.stats = stats;
    });

    // Charger les méthodes de paiement
    this.caisseService.getPaymentMethods().subscribe(methods => {
      this.paymentMethods = methods;
    });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(value);
  }

  getStatusSeverity(status: string): string {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'danger';
      default:
        return 'info';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'completed':
        return 'Complété';
      case 'pending':
        return 'En attente';
      case 'cancelled':
        return 'Annulé';
      default:
        return 'Inconnu';
    }
  }

  openClotureDialog(): void {
    this.displayClotureDialog = true;
  }

  confirmCloture(): void {
    this.confirmationService.confirm({
      message: 'Êtes-vous sûr de vouloir clôturer la caisse du jour ?',
      header: 'Confirmation de clôture',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Oui, clôturer',
      rejectLabel: 'Annuler',
      accept: () => {
        this.cloturerCaisse();
      }
    });
  }

  cloturerCaisse(): void {
    this.caisseService.cloturerCaisse().subscribe(success => {
      if (success) {
        this.displayClotureDialog = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Clôture réussie',
          detail: 'La caisse du jour a été clôturée avec succès'
        });
      }
    });
  }

  exportTransactions(): void {
    this.messageService.add({
      severity: 'info',
      summary: 'Export en cours',
      detail: 'Les transactions sont en cours d\'export...'
    });
  }
}