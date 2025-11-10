import { Component } from '@angular/core';
import { BibliotecaList } from './components/biblioteca-list/biblioteca-list';

@Component({
  selector: 'app-biblioteca-page',
  standalone: true,
  imports: [BibliotecaList],
  template: `
    <div class="container">
      <h1>Biblioteca - Página</h1>
      <app-biblioteca-list></app-biblioteca-list>
    </div>
  `,
})
export class BibliotecaPage {}
