import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { TypeModel } from '../models/type-model';

@Injectable({ providedIn: 'root' })
export class TypeService {
  private http = inject(HttpClient);

  getAll() {
    return this.http
      .get<{ data: TypeModel[] }>(`http://localhost:8000/api/typeassurances`)
      .pipe(map((res) => res.data));
  }

  getById(id: number) {
    return this.http
      .get<{ data: TypeModel }>(`http://localhost:8000/api/typeassurances/${id}`)
      .pipe(map((res) => res.data));
  }

  create(type: TypeModel) {
    return this.http.post(`http://localhost:8000/api/typeassurances`, type);
  }

  update(id: number, type: TypeModel) {
    return this.http.put(`http://localhost:8000/api/typeassurances/${id}`, type);
  }

  delete(id: number) {
    return this.http.delete(`http://localhost:8000/api/typeassurances/${id}`);
  }
}
