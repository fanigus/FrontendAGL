import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { RessourcesHumainesRoutingModule } from './ressources-humaines-routing.module';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { RHService } from './services/rh.service';
import { CommonModule } from '@angular/common';
// import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    EmployeeListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RessourcesHumainesRoutingModule,
    FormsModule,
  ],
  providers: [
    RHService
  ]
})
export class RessourcesHumainesModule { }