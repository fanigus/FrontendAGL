import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FournisseursRoutingModule } from './fournisseurs-routing.module';
import { FournisseurListComponent } from './fournisseur-list/fournisseur-list.component';
import { FournisseurService } from './services/fournisseur.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    FournisseurListComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    FournisseursRoutingModule
  ],
  providers: [
    FournisseurService
  ]
})
export class FournisseursModule { }