import { Component } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  sidebarVisible: boolean = true;

  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }
}