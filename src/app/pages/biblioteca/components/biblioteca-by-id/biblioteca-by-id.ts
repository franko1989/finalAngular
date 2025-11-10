import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BibliotecaService } from '../../services/biblioteca.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-biblioteca-by-id',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './biblioteca-by-id.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BibliotecaById {
  public book$!: Observable<any>;

  constructor(private route: ActivatedRoute, private service: BibliotecaService) {
    const idStr = this.route.snapshot.paramMap.get('id');
    const id = idStr ? Number(idStr) : NaN;
    if (!isNaN(id)) {
      this.book$ = this.service.getBookById(id);
    } else {
      this.book$ = of(null);
    }
  }
}
