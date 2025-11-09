import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StockAdd } from "../../components/stockAdd/stockAdd";
import { StockService } from '../../services/stockService';
import {StockList} from '../../components/stockList/stockList';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [StockAdd, StockList],
  templateUrl: './stock.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Stock {
  public stockSevice=inject(StockService)
 }
