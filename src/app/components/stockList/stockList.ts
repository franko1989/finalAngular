import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { stock } from '../../interfaces/stock.interface';
import { StockService } from '../../services/stockService';
import { StockAdd } from '../stockAdd/stockAdd';


@Component({
  selector: 'stock-list',
  standalone: true,
  imports: [],
  templateUrl: './stockList.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockList {
  stockTitle=signal<string>("Listado del Stock")
  stockList=input.required<stock[]>();
 }
