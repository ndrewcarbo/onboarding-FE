import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Cliente {
  _id?:string;
  nome: string;
  cognome: string;
  email: string;
  statoOnboarding: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = 'http://localhost:8081/api/clienti';

  constructor(private http: HttpClient) {}

  salvaCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }

  getClienti(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl);
  }

  updateCliente(cliente: Cliente): Observable<Cliente> {
  return this.http.put<Cliente>(`${this.apiUrl}/update`, cliente);
  }

  deleteCliente(id: string): Observable<any> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
