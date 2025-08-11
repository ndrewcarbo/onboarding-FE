import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Cliente } from '../../services/cliente';
import { ClienteService } from '../../services/cliente';

@Component({
  selector: 'app-cliente-lista',
  imports: [CommonModule],
  templateUrl: './cliente-lista.html',
  styleUrl: './cliente-lista.css'
})
export class ClienteLista {
  elenco: Cliente[] = new Array();

  constructor(private service: ClienteService){}

  ngOnInit(){
    this.service.getClienti().subscribe({
      next: (clienti) => {
        this.elenco = clienti;
      },
      error: (err) => {
        console.log('Errore:', err);
      }
    });
  }
}
