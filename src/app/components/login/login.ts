import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {


  username = "";
  password = "";
  
  constructor(private authService: Auth, private route: Router){}


   onLogin() {
    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        console.log('Login effettuato con successo');
        this.route.navigate(['clienti']);
      },
      error: () => {
        console.log('Credenziali non valide');
      }
    });
  }
}
