import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StockStats, Product, Category, StockMovement, StockAlert } from '../models/stock.model';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  constructor() { }

  // Récupérer les statistiques de stock
  getStockStats(): Observable<StockStats[]> {
    const stats: StockStats[] = [
      {
        label: 'Total produits',
        value: 1247,
        icon: 'pi pi-box',
        iconColor: '#3b82f6',
        subtitle: 'Dans l\'inventaire',
        trendType: 'neutral'
      },
      {
        label: 'En stock',
        value: 1229,
        icon: 'pi pi-check-circle',
        iconColor: '#10b981',
        subtitle: 'Disponibles',
        trendType: 'up'
      },
      {
        label: 'Stock faible',
        value: 14,
        icon: 'pi pi-exclamation-triangle',
        iconColor: '#f59e0b',
        subtitle: 'Nécessite réapprovisionnement',
        trendType: 'down'
      },
      {
        label: 'Rupture',
        value: 4,
        icon: 'pi pi-times-circle',
        iconColor: '#ef4444',
        subtitle: 'Action immédiate requise',
        trendType: 'down'
      }
    ];
    return of(stats);
  }

  // Récupérer tous les produits
  getProducts(): Observable<Product[]> {
    const products: Product[] = [
      {
        id: 1,
        nom: 'Lait demi-écrémé 1L',
        categorie: 'Produits laitiers',
        quantite: 145,
        seuil: 50,
        prix: 1.20,
        fournisseur: 'Lactalis',
        statut: 'En stock',
        sku: 'LAI-001'
      },
      {
        id: 2,
        nom: 'Pain de mie',
        categorie: 'Boulangerie',
        quantite: 78,
        seuil: 30,
        prix: 1.50,
        fournisseur: 'Harry\'s',
        statut: 'En stock',
        sku: 'BOU-045'
      },
      {
        id: 3,
        nom: 'Eau minérale 1.5L',
        categorie: 'Boissons',
        quantite: 15,
        seuil: 100,
        prix: 0.50,
        fournisseur: 'Evian',
        statut: 'Stock faible',
        sku: 'BOI-012'
      },
      {
        id: 4,
        nom: 'Yaourt nature x8',
        categorie: 'Produits laitiers',
        quantite: 230,
        seuil: 80,
        prix: 3.20,
        fournisseur: 'Danone',
        statut: 'En stock',
        sku: 'LAI-025'
      },
      {
        id: 5,
        nom: 'Pâtes 500g',
        categorie: 'Épicerie',
        quantite: 0,
        seuil: 50,
        prix: 1.80,
        fournisseur: 'Barilla',
        statut: 'Rupture',
        sku: 'EPI-008'
      },
      {
        id: 6,
        nom: 'Pommes Golden 1kg',
        categorie: 'Fruits',
        quantite: 5,
        seuil: 50,
        prix: 2.50,
        fournisseur: 'Local Bio',
        statut: 'Rupture',
        sku: 'FRU-101'
      },
      {
        id: 7,
        nom: 'Huile d\'olive 1L',
        categorie: 'Épicerie',
        quantite: 65,
        seuil: 30,
        prix: 8.90,
        fournisseur: 'Puget',
        statut: 'En stock',
        sku: 'EPI-034'
      },
      {
        id: 8,
        nom: 'Jus d\'orange 1L',
        categorie: 'Boissons',
        quantite: 28,
        seuil: 40,
        prix: 2.80,
        fournisseur: 'Tropicana',
        statut: 'Stock faible',
        sku: 'BOI-056'
      },
      {
        id: 9,
        nom: 'Fromage Emmental 200g',
        categorie: 'Produits laitiers',
        quantite: 95,
        seuil: 40,
        prix: 3.50,
        fournisseur: 'Président',
        statut: 'En stock',
        sku: 'LAI-089'
      },
      {
        id: 10,
        nom: 'Café moulu 250g',
        categorie: 'Épicerie',
        quantite: 120,
        seuil: 50,
        prix: 4.50,
        fournisseur: 'Carte Noire',
        statut: 'En stock',
        sku: 'EPI-078'
      }
    ];
    return of(products);
  }

  // Récupérer les catégories
  getCategories(): Observable<Category[]> {
    const categories: Category[] = [
      { id: 1, nom: 'Toutes catégories', icon: 'pi pi-list', couleur: '#6b7280', produitsCount: 1247 },
      { id: 2, nom: 'Produits laitiers', icon: 'pi pi-box', couleur: '#3b82f6', produitsCount: 145 },
      { id: 3, nom: 'Boulangerie', icon: 'pi pi-shopping-bag', couleur: '#f59e0b', produitsCount: 78 },
      { id: 4, nom: 'Boissons', icon: 'pi pi-cup', couleur: '#10b981', produitsCount: 312 },
      { id: 5, nom: 'Épicerie', icon: 'pi pi-shopping-cart', couleur: '#8b5cf6', produitsCount: 456 },
      { id: 6, nom: 'Fruits', icon: 'pi pi-apple', couleur: '#ec4899', produitsCount: 89 },
      { id: 7, nom: 'Hygiène', icon: 'pi pi-heart', couleur: '#06b6d4', produitsCount: 167 }
    ];
    return of(categories);
  }

  // Récupérer l'historique des mouvements
  getStockMovements(): Observable<StockMovement[]> {
    const now = new Date();
    const movements: StockMovement[] = [
      {
        id: 1,
        produit: 'Lait demi-écrémé 1L',
        type: 'Entrée',
        quantite: 200,
        date: new Date(now.setHours(10, 30)),
        utilisateur: 'Jean Dupont',
        raison: 'Livraison fournisseur'
      },
      {
        id: 2,
        produit: 'Pain de mie',
        type: 'Sortie',
        quantite: 45,
        date: new Date(now.setHours(14, 15)),
        utilisateur: 'Marie Leblanc',
        raison: 'Vente'
      },
      {
        id: 3,
        produit: 'Eau minérale 1.5L',
        type: 'Ajustement',
        quantite: -5,
        date: new Date(now.setHours(16, 45)),
        utilisateur: 'Jean Dupont',
        raison: 'Inventaire'
      },
      {
        id: 4,
        produit: 'Yaourt nature x8',
        type: 'Entrée',
        quantite: 150,
        date: new Date(now.setHours(9, 20)),
        utilisateur: 'Jean Dupont',
        raison: 'Livraison fournisseur'
      },
      {
        id: 5,
        produit: 'Pommes Golden 1kg',
        type: 'Retour',
        quantite: 10,
        date: new Date(now.setHours(11, 10)),
        utilisateur: 'Marie Leblanc',
        raison: 'Produit endommagé'
      }
    ];
    return of(movements);
  }

  // Récupérer les alertes
  getStockAlerts(): Observable<StockAlert[]> {
    const alerts: StockAlert[] = [
      {
        id: 1,
        produit: 'Pâtes 500g',
        categorie: 'Épicerie',
        quantiteActuelle: 0,
        seuil: 50,
        type: 'rupture',
        priorite: 'high'
      },
      {
        id: 2,
        produit: 'Pommes Golden 1kg',
        categorie: 'Fruits',
        quantiteActuelle: 5,
        seuil: 50,
        type: 'rupture',
        priorite: 'high'
      },
      {
        id: 3,
        produit: 'Eau minérale 1.5L',
        categorie: 'Boissons',
        quantiteActuelle: 15,
        seuil: 100,
        type: 'faible',
        priorite: 'medium'
      },
      {
        id: 4,
        produit: 'Jus d\'orange 1L',
        categorie: 'Boissons',
        quantiteActuelle: 28,
        seuil: 40,
        type: 'faible',
        priorite: 'medium'
      }
    ];
    return of(alerts);
  }

  // Ajouter un produit
  addProduct(product: Product): Observable<boolean> {
    return of(true);
  }

  // Mettre à jour un produit
  updateProduct(product: Product): Observable<boolean> {
    return of(true);
  }

  // Supprimer un produit
  deleteProduct(id: number): Observable<boolean> {
    return of(true);
  }
}