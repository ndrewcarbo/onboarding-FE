import { Routes } from '@angular/router';
import { ClienteInserisci } from './components/cliente-inserisci/cliente-inserisci';
import { ClienteLista } from './components/cliente-lista/cliente-lista';

export const routes: Routes = [
    {path: "clienti/inserisci", component: ClienteInserisci},
    {path: "clienti", component: ClienteLista}
];
