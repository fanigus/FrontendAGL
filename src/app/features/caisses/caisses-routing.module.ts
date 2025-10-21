import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CaisseListComponent } from './caisse-list/caisse-list.component';

const routes: Routes = [
  {
    path: '',
    component: CaisseListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CaissesRoutingModule { }