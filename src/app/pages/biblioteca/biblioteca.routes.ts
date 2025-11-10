import { Routes } from '@angular/router';

export const bibliotecaRoutes: Routes = [
    {
        path:'',
        loadComponent:()=>import('./components/biblioteca-list/biblioteca-list').then(m=>m.BibliotecaList)
    },
    {
        path:'create-biblioteca',
        loadComponent:()=>import('./components/biblioteca-create/biblioteca-create').then(m=>m.BibliotecaCreate)
    },
    {
        path:':id',
        loadComponent:()=>import('./components/biblioteca-by-id/biblioteca-by-id').then(m=>m.BibliotecaById)
    },
    
    {
        path:'**',
        redirectTo:''
    },
];

