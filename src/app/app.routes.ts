import { Routes } from '@angular/router';
import { ClienteInserisci } from './components/cliente-inserisci/cliente-inserisci';
import { ClienteLista } from './components/cliente-lista/cliente-lista';
import { ModificaCliente } from './components/modifica-cliente/modifica-cliente';
import { Login } from './components/login/login';
import { loginGuard } from './services/loginGuard';
import { authGuard } from './services/authGuard';

export const routes: Routes = [
    {path: "", redirectTo: "login", pathMatch:'full'},
    {path: "login", component: Login, canActivate: [loginGuard]},
    {path: "clienti", component: ClienteLista, canActivate: [authGuard]},
    {path: "clienti/inserisci", component: ClienteInserisci, canActivate: [authGuard]},
    {path: "modifica-cliente/:id", component: ModificaCliente, canActivate: [authGuard]}
];
