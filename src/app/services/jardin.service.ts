import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JardinOumabs } from '../models/jardin-oumabs';

@Injectable({
  providedIn: 'root'
})
export class JardinService {
  private readonly baseUrl = '/api/jardins';

  constructor(private http: HttpClient) {}

  getAll(): Observable<JardinOumabs[]> {
    return this.http.get<JardinOumabs[]>(this.baseUrl);
  }

  get(id: number): Observable<JardinOumabs> {
    return this.http.get<JardinOumabs>(`${this.baseUrl}/${id}`);
  }

  addJardin(jardin: JardinOumabs): Observable<JardinOumabs> {
    return this.http.post<JardinOumabs>(this.baseUrl, jardin);
  }

  update(id: number, jardin: JardinOumabs): Observable<JardinOumabs> {
    return this.http.put<JardinOumabs>(`${this.baseUrl}/${id}`, jardin);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
