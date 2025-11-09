import { effect, Injectable, signal } from '@angular/core';
import { stock } from '../interfaces/stock.interface';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  constructor() { }
 
  stocklist=signal<stock[]>(loadFromLocalStorage());
  saveStocksInLocalStorage=effect(()=>{
    localStorage.setItem('stock',JSON.stringify(this.stocklist()));
  });
  addStock(stockItem:stock){
    stockItem.avaliable=stockItem.cuantity>0;
    this.stocklist.update((list)=>[...list,stockItem]);
  }
}
function loadFromLocalStorage():stock[]{
  const stock = localStorage.getItem('stock');
  return stock ? JSON.parse(stock):[];
}
