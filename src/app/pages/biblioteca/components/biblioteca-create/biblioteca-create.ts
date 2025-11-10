import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { BibliotecaService } from '../../services/biblioteca.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Book } from '../../interfaces/biblioteca.interface';

@Component({
  selector: 'app-biblioteca-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './biblioteca-create.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BibliotecaCreate {
  private fb = inject(FormBuilder);
  constructor(
    private service: BibliotecaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  public form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    author: ['', [Validators.required, Validators.minLength(2)]],
    genre: ['', [Validators.required, Validators.minLength(2)]],
    stock: [0, [Validators.required, Validators.min(0)]]
  });

  save() {
    if (this.form.invalid) {
      console.warn('Formulario inválido. Por favor completa todos los campos requeridos.');
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;
    const payload: Partial<Book> = {
      title: v.title ?? '',
      author: v.author ?? '',
      genre: v.genre ?? '',
      stock: Number(v.stock ?? 0),
    };
    
    console.log('Guardando libro:', payload);
    this.service.createBook(payload).subscribe({
      next: () => {
        console.log('Libro guardado exitosamente.');
       
        this.router.navigate(['../'], { relativeTo: this.route });
      },
      error: (err) => {
        console.error('Error al guardar el libro:', err);
      }
    });
  }
}
