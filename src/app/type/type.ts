import { Component, inject, signal } from '@angular/core';

import { TypeModel } from '../models/type-model';
import { TypeService } from '../services/type-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-type',
  imports: [RouterLink],
  templateUrl: './type.html',
  styleUrl: './type.css',
})
export class Type {
  tabType = signal<TypeModel[]>([]);
  //Injection
  /*public constructor(public http: HttpClient ) {

  }*/

  private typeService = inject(TypeService);

  //constructeur
  ngOnInit() {
    this.getAll();
  }

  getAll() {
    this.typeService.getAll().subscribe((res) => {
      this.tabType.set(res);
      console.log(res);
    });
  }

  delete(id: number): void {
    this.typeService.delete(id).subscribe((res) => {
      this.getAll();
    });
  }
}
