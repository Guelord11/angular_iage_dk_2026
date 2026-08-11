import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { AssuranceModel } from '../models/assurance-model';

@Injectable({ providedIn: 'root' })
export class AssuranceService {
  private http = inject(HttpClient);

  getAll() {
    return this.http
      .get<{ data: AssuranceModel[] }>(`http://localhost:8000/api/assurances`)
      .pipe(map((res) => res.data));
  }

  getById(id: number) {
    return this.http
      .get<{ data: AssuranceModel }>(`http://localhost:8000/api/assurances/${id}`)
      .pipe(map((res) => res.data));
  }

  create(assurance: AssuranceModel) {
    return this.http.post(`http://localhost:8000/api/assurances`, assurance);
  }

  update(id: number, assurance: AssuranceModel) {
    return this.http.put(`http://localhost:8000/api/assurances/${id}`, assurance);
  }

  delete(id: number) {
    return this.http.delete(`http://localhost:8000/api/assurances/${id}`);
  }
}
