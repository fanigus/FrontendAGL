import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FournisseurStats, Fournisseur, FournisseurCategory, Commande } from '../models/fournisseur.model';

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {

  constructor() { }

  // Récupérer les statistiques fournisseurs
  getFournisseurStats(): Observable<FournisseurStats[]> {
    const stats: FournisseurStats[] = [
      {
        label: 'Total fournisseurs',
        value: 45,
        icon: 'pi pi-truck',
        iconColor: '#3b82f6',
        subtitle: 'Partenaires actifs',
        trendType: 'neutral'
      },
      {
        label: 'Actifs',
        value: 38,
        icon: 'pi pi-check-circle',
        iconColor: '#10b981',
        subtitle: 'En collaboration',
        trendType: 'up'
      },
      {
        label: 'Commandes en cours',
        value: 12,
        icon: 'pi pi-shopping-cart',
        iconColor: '#f59e0b',
        subtitle: 'À recevoir',
        trendType: 'neutral'
      },
      {
        label: 'Montant total',
        value: '156 890 FCFA',
        icon: 'pi pi-dollar',
        iconColor: '#8b5cf6',
        subtitle: 'Ce mois-ci',
        trendType: 'up'
      }
    ];
    return of(stats);
  }

  // Récupérer tous les fournisseurs
  getFournisseurs(): Observable<Fournisseur[]> {
    const fournisseurs: Fournisseur[] = [
      {
        id: 1,
        nom: 'Lactalis',
        categorie: 'Produits laitiers',
        email: 'contact@lactalis.fr',
        telephone: '01 23 45 67 89',
        adresse: '10 Rue de la Laiterie',
        ville: 'Paris',
        codePostal: '75001',
        pays: 'France',
        siret: '123 456 789 00012',
        statut: 'Actif',
        noteQualite: 4.5,
        totalCommandes: 156,
        montantTotal: 45600,
        delaiLivraison: 2,
        dateCreation: new Date('2020-01-15'),
        contactPrincipal: 'Jean Martin'
      },
      {
        id: 2,
        nom: 'Barilla',
        categorie: 'Épicerie',
        email: 'france@barilla.com',
        telephone: '01 34 56 78 90',
        adresse: '25 Avenue des Pâtes',
        ville: 'Lyon',
        codePostal: '69001',
        pays: 'France',
        siret: '234 567 890 00023',
        statut: 'Actif',
        noteQualite: 4.8,
        totalCommandes: 234,
        montantTotal: 67800,
        delaiLivraison: 3,
        dateCreation: new Date('2019-03-20'),
        contactPrincipal: 'Marie Dupont'
      },
      {
        id: 3,
        nom: 'Evian',
        categorie: 'Boissons',
        email: 'pro@evian.fr',
        telephone: '01 45 67 89 01',
        adresse: '5 Route de la Source',
        ville: 'Évian-les-Bains',
        codePostal: '74500',
        pays: 'France',
        siret: '345 678 901 00034',
        statut: 'Actif',
        noteQualite: 4.7,
        totalCommandes: 189,
        montantTotal: 34500,
        delaiLivraison: 2,
        dateCreation: new Date('2018-06-10'),
        contactPrincipal: 'Pierre Bernard'
      },
      {
        id: 4,
        nom: 'Danone',
        categorie: 'Produits laitiers',
        email: 'b2b@danone.fr',
        telephone: '01 56 78 90 12',
        adresse: '17 Boulevard Haussmann',
        ville: 'Paris',
        codePostal: '75009',
        pays: 'France',
        siret: '456 789 012 00045',
        statut: 'Actif',
        noteQualite: 4.6,
        totalCommandes: 198,
        montantTotal: 56700,
        delaiLivraison: 2,
        dateCreation: new Date('2019-09-05'),
        contactPrincipal: 'Sophie Moreau'
      },
      {
        id: 5,
        nom: 'Harry\'s',
        categorie: 'Boulangerie',
        email: 'commandes@harrys.fr',
        telephone: '01 67 89 01 23',
        adresse: '8 Rue du Pain',
        ville: 'Nantes',
        codePostal: '44000',
        pays: 'France',
        siret: '567 890 123 00056',
        statut: 'Actif',
        noteQualite: 4.4,
        totalCommandes: 145,
        montantTotal: 23400,
        delaiLivraison: 1,
        dateCreation: new Date('2020-02-14'),
        contactPrincipal: 'Luc Petit'
      },
      {
        id: 6,
        nom: 'Tropicana',
        categorie: 'Boissons',
        email: 'pro@tropicana.fr',
        telephone: '01 78 90 12 34',
        adresse: '12 Avenue des Fruits',
        ville: 'Marseille',
        codePostal: '13001',
        pays: 'France',
        siret: '678 901 234 00067',
        statut: 'Actif',
        noteQualite: 4.3,
        totalCommandes: 167,
        montantTotal: 45600,
        delaiLivraison: 3,
        dateCreation: new Date('2019-11-20'),
        contactPrincipal: 'Claire Richard'
      },
      {
        id: 7,
        nom: 'Local Bio',
        categorie: 'Fruits et légumes',
        email: 'contact@localbio.fr',
        telephone: '01 89 01 23 45',
        adresse: '3 Chemin des Fermes',
        ville: 'Bordeaux',
        codePostal: '33000',
        pays: 'France',
        siret: '789 012 345 00078',
        statut: 'Actif',
        noteQualite: 4.9,
        totalCommandes: 89,
        montantTotal: 12300,
        delaiLivraison: 1,
        dateCreation: new Date('2021-04-12'),
        contactPrincipal: 'Thomas Robert'
      },
      {
        id: 8,
        nom: 'Puget',
        categorie: 'Épicerie',
        email: 'b2b@puget.fr',
        telephone: '01 90 12 34 56',
        adresse: '20 Route des Oliviers',
        ville: 'Nice',
        codePostal: '06000',
        pays: 'France',
        siret: '890 123 456 00089',
        statut: 'Inactif',
        noteQualite: 4.2,
        totalCommandes: 67,
        montantTotal: 8900,
        delaiLivraison: 4,
        dateCreation: new Date('2020-07-08'),
        contactPrincipal: 'Anne Blanc'
      }
    ];
    return of(fournisseurs);
  }

  // Récupérer les catégories
  getCategories(): Observable<FournisseurCategory[]> {
    const categories: FournisseurCategory[] = [
      { id: 1, nom: 'Toutes catégories', icon: 'pi pi-list', couleur: '#6b7280', fournisseursCount: 45 },
      { id: 2, nom: 'Produits laitiers', icon: 'pi pi-box', couleur: '#3b82f6', fournisseursCount: 8 },
      { id: 3, nom: 'Épicerie', icon: 'pi pi-shopping-cart', couleur: '#10b981', fournisseursCount: 12 },
      { id: 4, nom: 'Boissons', icon: 'pi pi-cup', couleur: '#f59e0b', fournisseursCount: 6 },
      { id: 5, nom: 'Boulangerie', icon: 'pi pi-shopping-bag', couleur: '#8b5cf6', fournisseursCount: 5 },
      { id: 6, nom: 'Fruits et légumes', icon: 'pi pi-apple', couleur: '#ec4899', fournisseursCount: 7 },
      { id: 7, nom: 'Boucherie', icon: 'pi pi-heart', couleur: '#ef4444', fournisseursCount: 4 },
      { id: 8, nom: 'Hygiène', icon: 'pi pi-star', couleur: '#06b6d4', fournisseursCount: 3 }
    ];
    return of(categories);
  }

  // Récupérer les commandes
  getCommandes(): Observable<Commande[]> {
    const now = new Date();
    const commandes: Commande[] = [
      {
        id: 1,
        numero: 'CMD-2024-001',
        fournisseur: 'Lactalis',
        dateCommande: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2),
        dateLivraison: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
        montant: 3450.00,
        nbArticles: 150,
        statut: 'En cours',
        modePaiement: 'Virement'
      },
      {
        id: 2,
        numero: 'CMD-2024-002',
        fournisseur: 'Barilla',
        dateCommande: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5),
        dateLivraison: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2),
        montant: 2890.50,
        nbArticles: 200,
        statut: 'Livrée',
        modePaiement: 'Virement'
      },
      {
        id: 3,
        numero: 'CMD-2024-003',
        fournisseur: 'Evian',
        dateCommande: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
        dateLivraison: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2),
        montant: 1560.00,
        nbArticles: 300,
        statut: 'Confirmée',
        modePaiement: 'Virement'
      },
      {
        id: 4,
        numero: 'CMD-2024-004',
        fournisseur: 'Danone',
        dateCommande: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
        montant: 4230.00,
        nbArticles: 180,
        statut: 'En attente',
        modePaiement: 'Virement'
      },
      {
        id: 5,
        numero: 'CMD-2024-005',
        fournisseur: 'Harry\'s',
        dateCommande: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3),
        dateLivraison: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
        montant: 890.00,
        nbArticles: 100,
        statut: 'En cours',
        modePaiement: 'Chèque'
      },
      {
        id: 6,
        numero: 'CMD-2024-006',
        fournisseur: 'Local Bio',
        dateCommande: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7),
        dateLivraison: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6),
        montant: 670.00,
        nbArticles: 50,
        statut: 'Livrée',
        modePaiement: 'Virement'
      }
    ];
    return of(commandes);
  }

  // Ajouter un fournisseur
  addFournisseur(fournisseur: Fournisseur): Observable<boolean> {
    return of(true);
  }

  // Mettre à jour un fournisseur
  updateFournisseur(fournisseur: Fournisseur): Observable<boolean> {
    return of(true);
  }

  // Supprimer un fournisseur
  deleteFournisseur(id: number): Observable<boolean> {
    return of(true);
  }

  // Passer une commande
  createCommande(commande: Commande): Observable<boolean> {
    return of(true);
  }
}