import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() visible: boolean = true;

  menuItems: MenuItem[] = [
    { label: 'Tableau de bord', icon: 'pi pi-th-large', route: '/dashboard' },
    { label: 'Stocks', icon: 'pi pi-box', route: '/stocks' },
    { label: 'Caisses', icon: 'pi pi-credit-card', route: '/caisses' },
    { label: 'Ressources humaines', icon: 'pi pi-users', route: '/ressources-humaines' },
    { label: 'Fournisseurs', icon: 'pi pi-truck', route: '/fournisseurs' },
  ];

  constructor(private router: Router) {}

  isActive(route: string): boolean {
    return this.router.url.startsWith(route);
  }

  navigate(route: string): void {
    this.router.navigate([route]);
  }
}