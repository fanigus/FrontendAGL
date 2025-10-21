import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { CaissesRoutingModule } from './caisses-routing.module';
import { CaisseListComponent } from './caisse-list/caisse-list.component';
import { CaisseService } from './services/caisses.service';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    CaisseListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CaissesRoutingModule
  ],
  providers: [
    CaisseService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CaissesModule { }