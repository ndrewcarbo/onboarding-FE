import { Routes } from '@angular/router';
import { ClienteInserisci } from './components/cliente-inserisci/cliente-inserisci';
import { ClienteLista } from './components/cliente-lista/cliente-lista';
import { ModificaCliente } from './components/modifica-cliente/modifica-cliente';
import { Login } from './components/login/login';

export const routes: Routes = [
    {path: "", redirectTo: "login", pathMatch:'full'},
    {path: "login", component: Login},
    {path: "clienti", component: ClienteLista},
    {path: "clienti/inserisci", component: ClienteInserisci},
    {path: "modifica-cliente/:id", component: ModificaCliente}
];
