import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgClass, NgFor, JsonPipe } from '@angular/common';
import { stock } from '../../interfaces/stock.interface';
import { ReactiveStockList } from '../../components/reactiveStockList/reactiveStockList';

@Component({
  selector: 'app-reactive-stock',
  standalone: true,
  imports: [ReactiveFormsModule,JsonPipe, ReactiveStockList],
  templateUrl: './reactive-stock.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReactiveStock {
  public title = signal('Formulario Reactivo de Stock');
  
  private fb = new FormBuilder();

  public myForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    cuantity: [0, [Validators.required, Validators.min(0)]],
  });


  public stockList = signal<stock[]>([]);


  public onSave(): void {
    if (this.myForm.valid) {
      const newStock: stock = {
        id: Date.now(),
        name: this.myForm.value.name!,
        cuantity: this.myForm.value.cuantity!,
        avaliable: this.myForm.value.cuantity! > 0,
      };

     
      this.stockList.update(list => [...list, newStock]);

    
      this.myForm.reset({ name: '', cuantity: 0 });
    }
  }
}



