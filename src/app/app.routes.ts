import { Routes } from '@angular/router';
import { ClienteInserisci } from './components/cliente-inserisci/cliente-inserisci';
import { ClienteLista } from './components/cliente-lista/cliente-lista';
import { ModificaCliente } from './components/modifica-cliente/modifica-cliente';

export const routes: Routes = [
    {path: "", redirectTo: "clienti", pathMatch:'full'},
    {path: "clienti", component: ClienteLista},
    {path: "clienti/inserisci", component: ClienteInserisci},
    {path: "modifica-cliente/:id", component: ModificaCliente}
];
