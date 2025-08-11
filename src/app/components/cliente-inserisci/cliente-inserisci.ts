import { Component } from '@angular/core';
import { ClienteService } from '../../services/cliente';
import { Cliente } from '../../services/cliente';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
    

    constructor(private clienteService: ClienteService) {}


    onSubmit(): void {
    this.clienteService.salvaCliente(this.cliente).subscribe({
      next: (res) => {
        alert('Cliente salvato');
        this.cliente = { nome: '', cognome: '', email: '', statoOnboarding: 'IN_CORSO' };
      },
      error: (err) => {
        console.error(err);
        alert('Errore nel salvataggio');
      }
    });
  }
}


