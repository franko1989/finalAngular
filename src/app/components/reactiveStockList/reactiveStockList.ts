import { Component, Input } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'reactive-stock-list',
  standalone: true,
  imports: [NgClass, NgFor],
  templateUrl: './reactiveStockList.html',
})
export class ReactiveStockList {
  @Input() stockList: stock[] = [];
}
