import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { stock } from '../../interfaces/stock.interface';
import { ReactiveStockList } from '../../components/reactiveStockList/reactiveStockList';

@Component({
  selector: 'app-reactive-stock',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, ReactiveStockList],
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

  // Cargar la lista desde localStorage o iniciar vacía
  public stockList = signal<stock[]>(this.getStockFromStorage());

  // Guardar stock en localStorage
  private saveStockToStorage(list: stock[]) {
    localStorage.setItem('reactiveStockList', JSON.stringify(list));
  }

  // Obtener stock de localStorage
  private getStockFromStorage(): stock[] {
    const data = localStorage.getItem('reactiveStockList');
    return data ? JSON.parse(data) : [];
  }

  public onSave(): void {
    if (this.myForm.valid) {
      const newStock: stock = {
        id: Date.now(),
        name: this.myForm.value.name!,
        cuantity: this.myForm.value.cuantity!,
        avaliable: this.myForm.value.cuantity! > 0,
      };

      // Actualizar la señal
      this.stockList.update(list => {
        const updated = [...list, newStock];
        this.saveStockToStorage(updated); // Guardar en localStorage
        return updated;
      });

      // Resetear formulario
      this.myForm.reset({ name: '', cuantity: 0 });
    }
  }
}



