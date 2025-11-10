import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BibliotecaService } from '../../services/biblioteca.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Book } from '../../interfaces/biblioteca.interface';


@Component({
  selector: 'app-biblioteca-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './biblioteca-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BibliotecaList {
  constructor(
    private bibliotecaService: BibliotecaService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.books$ = this.bibliotecaService.getBiblioteca();
  }

  public books$!: Observable<Book[]>;


  view(id: number) {
    this.router.navigate([String(id)], { relativeTo: this.route });
  }

 
  remove(id: number) {
    if (!confirm('¿Eliminar este libro?')) return;
    this.bibliotecaService.deleteBook(id).subscribe(() => {
      this.refresh();
    });
  }

  
  refresh() {
    this.books$ = this.bibliotecaService.getBiblioteca();
  }

  goCreate() {
  
    this.router.navigate(['create-biblioteca'], { relativeTo: this.route });
  }
}
