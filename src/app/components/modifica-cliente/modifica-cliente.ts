import { Component, OnInit } from '@angular/core';
import { Cliente, ClienteService } from '../../services/cliente';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modifica-cliente',
  imports: [CommonModule,FormsModule],
  templateUrl: './modifica-cliente.html',
  styleUrl: './modifica-cliente.css'
})
export class ModificaCliente implements OnInit {
  
  cliente!: Cliente;

  constructor(private route: ActivatedRoute, private service: ClienteService, private router: Router) {}


  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.service.getClienteById(id).subscribe({
      next: cliente => {
        this.cliente = cliente;
      },
      error: err => {
        console.error('Cliente non trovato o errore:', err);
      }
    });
  }
}


  salvaModifiche(): void {
    this.service.updateCliente(this.cliente).subscribe
    ({
      next: () =>{
        alert('Cliente aggiornato con successo');
        this.router.navigate(['clienti']);
      },
        
      error: err => 
        alert('Errore durante la Modifica')
    });
  }
}
