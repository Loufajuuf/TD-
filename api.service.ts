import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Accord, Partenaire, Dashboard } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = 'http://localhost:8080/api';
  dashboard(): Observable<Dashboard> { return this.http.get<Dashboard>(`${this.base}/dashboard`); }
  partenaires(): Observable<Partenaire[]> { return this.http.get<Partenaire[]>(`${this.base}/partenaires`); }
  savePartenaire(p: Partenaire): Observable<Partenaire> {
    return p.id ? this.http.put<Partenaire>(`${this.base}/partenaires/${p.id}`, p)
      : this.http.post<Partenaire>(`${this.base}/partenaires`, p);
  }
  deletePartenaire(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/partenaires/${id}`); }
  accords(): Observable<Accord[]> { return this.http.get<Accord[]>(`${this.base}/accords`); }
  saveAccord(a: Accord): Observable<Accord> {
    return a.id ? this.http.put<Accord>(`${this.base}/accords/${a.id}`, a)
      : this.http.post<Accord>(`${this.base}/accords`, a);
  }
  deleteAccord(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/accords/${id}`); }
}
