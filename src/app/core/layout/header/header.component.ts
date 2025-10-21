import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  
  userName: string = 'Marie Dupont';
  userRole: string = 'Administrateur';

  onProfileClick(): void {
    // Logique pour afficher le profil
    console.log('Profile clicked');
  }
}