import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { stock } from '../../interfaces/stock.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'stock-add',
  imports: [CommonModule],
  templateUrl: './stockAdd.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAdd {
  stockAddTitle=signal<string>('Agregar Stock'); 
  name = signal<string>('Boligrafo');
  cuantity=signal<number>(10);


  OnNewStock=output<stock>();

  AddStock(){
    const newStock:stock={
      id:Math.floor(Math.random()*100),
      name:this.name(),
      cuantity:Number(this.cuantity()),
      avaliable:this.cuantity()>0
    
    }
    this.OnNewStock.emit(newStock); 
    this.resetIputs();
  }
  resetIputs(){
    this.name.set('');
    this.cuantity.set(0);
  } 
 }

