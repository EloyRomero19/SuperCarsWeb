import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supercoche } from '../interfaces/supercoche';

@Injectable({
  providedIn: 'root'
})
export class CochesService {

  private modelosUrl = 'data/modelos.json';

  constructor(private http: HttpClient) {}

  obtenerModelos(): Observable<Supercoche[]> {
    return this.http.get<Supercoche[]>(this.modelosUrl);
  }
}
