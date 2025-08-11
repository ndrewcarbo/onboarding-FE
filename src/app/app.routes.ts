import { Routes } from '@angular/router';
import { ClienteInserisci } from './components/cliente-inserisci/cliente-inserisci';
import { ClienteLista } from './components/cliente-lista/cliente-lista';
import { ModificaCliente } from './components/modifica-cliente/modifica-cliente';

export const routes: Routes = [
    {path: "clienti/inserisci", component: ClienteInserisci},
    {path: "clienti", component: ClienteLista},
    {path: "modifica-cliente/:id", component: ModificaCliente}
];
