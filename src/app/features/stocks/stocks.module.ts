import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { StocksRoutingModule } from './stocks-routing.module';
import { StockListComponent } from './stock-list/stock-list.component';
import { StockService } from './services/stock.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    StockListComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    StocksRoutingModule
  ],
  providers: [
    StockService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StocksModule { }