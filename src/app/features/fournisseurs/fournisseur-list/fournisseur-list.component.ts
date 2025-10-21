import { Component, OnInit } from '@angular/core';
import { FournisseurService } from '../services/fournisseur.service';
import { FournisseurStats, Fournisseur, FournisseurCategory, Commande } from '../models/fournisseur.model';
import { MessageService, ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-fournisseur-list',
  templateUrl: './fournisseur-list.component.html',
  styleUrls: ['./fournisseur-list.component.scss'],
  providers: [MessageService, ConfirmationService]
})
export class FournisseurListComponent implements OnInit {
  stats: FournisseurStats[] = [];
  fournisseurs: Fournisseur[] = [];
  filteredFournisseurs: Fournisseur[] = [];
  categories: FournisseurCategory[] = [];
  commandes: Commande[] = [];

  selectedCategory: string = 'Toutes catégories';
  searchText: string = '';
  
  displayFournisseurDialog: boolean = false;
  displayCommandesDialog: boolean = false;
  fournisseurDialogTitle: string = 'Ajouter un fournisseur';
  selectedFournisseur: Fournisseur | null = null;
  isEditMode: boolean = false;

  // Nouveau fournisseur
  newFournisseur: Fournisseur = this.initFournisseur();
toastMessage: any;

  constructor(
    private fournisseurService: FournisseurService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.loadFournisseurData();
  }
  getStatusBadgeClass(statut: string) {
  switch (statut) {
    case 'Actif': return 'bg-success';
    case 'Inactif': return 'bg-secondary';
    case 'En attente': return 'bg-warning text-dark';
    default: return 'bg-light text-dark';
  }
}

getCommandeBadgeClass(statut: string) {
  switch (statut) {
    case 'Livrée': return 'bg-success';
    case 'En cours': return 'bg-primary';
    case 'Annulée': return 'bg-danger';
    default: return 'bg-secondary';
  }
}

  loadFournisseurData(): void {
    // Charger les statistiques
    this.fournisseurService.getFournisseurStats().subscribe(stats => {
      this.stats = stats;
    });

    // Charger les fournisseurs
    this.fournisseurService.getFournisseurs().subscribe(fournisseurs => {
      this.fournisseurs = fournisseurs;
      this.filteredFournisseurs = fournisseurs;
    });

    // Charger les catégories
    this.fournisseurService.getCategories().subscribe(categories => {
      this.categories = categories;
    });

    // Charger les commandes
    this.fournisseurService.getCommandes().subscribe(commandes => {
      this.commandes = commandes;
    });
  }

  initFournisseur(): Fournisseur {
    return {
      id: 0,
      nom: '',
      categorie: '',
      email: '',
      telephone: '',
      adresse: '',
      ville: '',
      codePostal: '',
      pays: 'France',
      siret: '',
      statut: 'Actif',
      noteQualite: 0,
      totalCommandes: 0,
      montantTotal: 0,
      delaiLivraison: 0,
      dateCreation: new Date(),
      contactPrincipal: ''
    };
  }

  filterByCategory(categoryName: string): void {
    this.selectedCategory = categoryName;
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.fournisseurs;

    // Filtre par catégorie
    if (this.selectedCategory !== 'Toutes catégories') {
      filtered = filtered.filter(f => f.categorie === this.selectedCategory);
    }

    // Filtre par recherche
    if (this.searchText) {
      const search = this.searchText.toLowerCase();
      filtered = filtered.filter(f => 
        f.nom.toLowerCase().includes(search) ||
        f.categorie.toLowerCase().includes(search) ||
        f.ville.toLowerCase().includes(search) ||
        f.email.toLowerCase().includes(search) ||
        f.contactPrincipal?.toLowerCase().includes(search)
      );
    }

    this.filteredFournisseurs = filtered;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  openNewFournisseurDialog(): void {
    this.isEditMode = false;
    this.fournisseurDialogTitle = 'Ajouter un fournisseur';
    this.newFournisseur = this.initFournisseur();
    this.displayFournisseurDialog = true;
  }

  openEditFournisseurDialog(fournisseur: Fournisseur): void {
    this.isEditMode = true;
    this.fournisseurDialogTitle = 'Modifier le fournisseur';
    this.newFournisseur = { ...fournisseur };
    this.displayFournisseurDialog = true;
  }

  saveFournisseur(): void {
    if (this.isEditMode) {
      this.fournisseurService.updateFournisseur(this.newFournisseur).subscribe(success => {
        if (success) {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Fournisseur modifié avec succès'
          });
          this.displayFournisseurDialog = false;
          this.loadFournisseurData();
        }
      });
    } else {
      this.fournisseurService.addFournisseur(this.newFournisseur).subscribe(success => {
        if (success) {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Fournisseur ajouté avec succès'
          });
          this.displayFournisseurDialog = false;
          this.loadFournisseurData();
        }
      });
    }
  }

  deleteFournisseur(fournisseur: Fournisseur): void {
    this.confirmationService.confirm({
      message: `Êtes-vous sûr de vouloir supprimer "${fournisseur.nom}" ?`,
      header: 'Confirmation de suppression',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Oui, supprimer',
      rejectLabel: 'Annuler',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.fournisseurService.deleteFournisseur(fournisseur.id).subscribe(success => {
          if (success) {
            this.messageService.add({
              severity: 'success',
              summary: 'Succès',
              detail: 'Fournisseur supprimé avec succès'
            });
            this.loadFournisseurData();
          }
        });
      }
    });
  }

  openCommandesDialog(): void {
    this.displayCommandesDialog = true;
  }

  getStatusSeverity(status: string): string {
    switch (status) {
      case 'Actif':
        return 'success';
      case 'Inactif':
        return 'danger';
      case 'En attente':
        return 'warning';
      default:
        return 'info';
    }
  }

  getCommandeStatusSeverity(status: string): string {
    switch (status) {
      case 'Livrée':
        return 'success';
      case 'En cours':
        return 'info';
      case 'Confirmée':
        return 'success';
      case 'En attente':
        return 'warning';
      case 'Annulée':
        return 'danger';
      default:
        return 'info';
    }
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
    }).format(value);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date));
  }

  exportFournisseurs(): void {
    this.messageService.add({
      severity: 'info',
      summary: 'Export en cours',
      detail: 'La liste des fournisseurs est en cours d\'export...'
    });
  }
}