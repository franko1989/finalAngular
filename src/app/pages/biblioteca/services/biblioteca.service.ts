import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Book } from '../interfaces/biblioteca.interface';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BibliotecaService {
  private httprequest: HttpClient;

  public url:string='http://localhost:3000/books'

  constructor(http: HttpClient){
    this.httprequest = http;
  }

  getBiblioteca():Observable<Book[]>{
    // Try HTTP request, but fall back to mock data if backend is unavailable
    const mock: Book[] = [
      { id: 1, title: 'Don Quijote', author: 'Cervantes', genre: 'Novela', stock: 3 },
      { id: 2, title: 'Cien Años de Soledad', author: 'G. García Márquez', genre: 'Realismo', stock: 5 },
    ];
    return this.httprequest.get<any>(this.url).pipe(
      // normalize ids to number in case backend returns strings
      // accept either an array or an object like { books: [...] }
      map((resp: any) => {
        const arr: any[] = Array.isArray(resp) ? resp : (resp && resp.books ? resp.books : []);
        return arr.map(item => ({ ...item, id: Number(item.id) } as Book));
      }),
      catchError((err) => {
        console.error('Error fetching biblioteca, falling back to mock', err);
        return of(mock);
      })
    );
  }

  getBookById(id:number){
    return this.httprequest.get<Book>(`${this.url}/${id}`).pipe(
      map((b: any) => ({ ...b, id: b && b.id ? Number(b.id) : b } as Book)),
      catchError(()=>of(null as any))
    );
  }

  createBook(book:Partial<Book>){
    return this.httprequest.post<Book>(this.url, book).pipe(catchError(()=>of(book as Book)));
  }

  updateBook(id:number, book:Partial<Book>){
    return this.httprequest.put<Book>(`${this.url}/${id}`, book).pipe(catchError(()=>of(book as Book)));
  }

  deleteBook(id:number){
    return this.httprequest.delete(`${this.url}/${id}`).pipe(catchError(()=>of(null)));
  }

}
