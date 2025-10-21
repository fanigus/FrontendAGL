import { Component, OnInit } from '@angular/core';
import { StockService } from '../services/stock.service';
import { StockStats, Product, Category, StockAlert } from '../models/stock.model';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.scss']
})
export class StockListComponent implements OnInit {
  stats: StockStats[] = [];
  product: Product[] = [];
  alerts: StockAlert[] = [];
  
  displayProductDialog: any = false;
  productDialogTitle: string = 'Ajouter un produit';
  selectedProduct: Product | null = null;
  isEditMode: boolean = false;
  searchTerm = '';
  selectedCategory = '';

  products = [
    { name: 'Lait demi-écrémé 1L', category: 'Produits laitiers', quantity: 145, threshold: 50, supplier: 'Lactalis', status: 'En stock' },
    { name: 'Pain de mie', category: 'Boulangerie', quantity: 78, threshold: 30, supplier: "Harry's", status: 'En stock' },
    { name: 'Eau minérale 6x1.5L', category: 'Boissons', quantity: 234, threshold: 100, supplier: 'Evian', status: 'En stock' },
    { name: 'Yaourt nature x12', category: 'Produits laitiers', quantity: 23, threshold: 40, supplier: 'Danone', status: 'Stock faible' },
    { name: 'Poulet fermier', category: 'Viandes', quantity: 12, threshold: 20, supplier: 'Fermier du coin', status: 'Stock faible' },
    { name: 'Pommes Golden 1kg', category: 'Fruits & Légumes', quantity: 67, threshold: 30, supplier: 'Local Bio', status: 'En stock' },
    { name: 'Savon liquide 500ml', category: 'Hygiène', quantity: 8, threshold: 25, supplier: 'Le Petit Marseillais', status: 'Critique' }
  ];

  constructor(
    private stockService: StockService
  ) {}

  ngOnInit(): void {
    this.loadStockData();
  }

  loadStockData(): void {
    // Charger les statistiques
    this.stockService.getStockStats().subscribe(stats => {
      this.stats = stats;
    });

  }
  get categories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }

  filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) &&
      (this.selectedCategory === '' || p.category === this.selectedCategory)
    );
  }


}