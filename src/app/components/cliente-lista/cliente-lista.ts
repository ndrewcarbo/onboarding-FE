import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Cliente } from '../../services/cliente';
import { ClienteService } from '../../services/cliente';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-cliente-lista',
  imports: [CommonModule, RouterModule],
  templateUrl: './cliente-lista.html',
  styleUrl: './cliente-lista.css'
})
export class ClienteLista {
  elenco: Cliente[] = new Array();
c: any;

  constructor(private service: ClienteService, private router: Router){}

  ngOnInit(){
    // this.service.getClienti().subscribe({
    //   next: (clienti) => {
    //     this.elenco = clienti;
    //   },
    //   error: (err) => {
    //     console.log('Errore:', err);
    //   }
    // });

    this.caricamentoClienti();
  }

  caricamentoClienti(): void {
  this.service.getClienti().subscribe({
    next: (clienti) => {
      this.elenco = clienti;
      console.log('Lista clienti aggiornata:', this.elenco);
    },
    error: (err) => console.error('Errore nel caricamento clienti:', err)
  });
  }

  deleteCliente(id: string) {
  console.log('Chiamata a rimzione con id:', id);
  this.service.deleteCliente(id).subscribe({
    next: () => {
      console.log('Cliente eliminato:', id);
      this.elenco = this.elenco.filter(c => c._id !== id);
    },
    error: (err) => {
      console.error('Errore nella cancellazione:', err);
      alert('Errore durante la cancellazione');
    }
  });
}

  updateCliente(cliente: Cliente) {
    this.router.navigate(['modifica-cliente', cliente.email]); 
  }
}
