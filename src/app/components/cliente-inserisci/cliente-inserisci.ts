import { Component } from '@angular/core';
import { ClienteService } from '../../services/cliente';
import { Cliente } from '../../services/cliente';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cliente-inserisci',
  //standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './cliente-inserisci.html',
  styleUrl: './cliente-inserisci.css'
})
export class ClienteInserisci {
    cliente: Cliente = {
      nome: '',
      cognome: '',
      email: '',
      statoOnboarding: 'IN_CORSO'
    };
    

    constructor(private clienteService: ClienteService, private router: Router) {}


    onSubmit(): void {
    this.clienteService.salvaCliente(this.cliente).subscribe({
      next: (res) => {
        alert('Cliente salvato');
        this.cliente = { nome: '', cognome: '', email: '', statoOnboarding: 'IN_CORSO' };
        this.router.navigate(['clienti']);
      },
      error: (err) => {
        console.error(err);
        alert('Errore nel salvataggio');
      }
    });
  }
}


