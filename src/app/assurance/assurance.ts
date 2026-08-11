import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AssuranceModel } from '../models/assurance-model';
import { AssuranceService } from '../services/assurance-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-assurance',
  imports: [RouterLink],
  templateUrl: './assurance.html',
  styleUrl: './assurance.css',
})
export class Assurance {
  tabAssurance = signal<AssuranceModel[]>([]);
  //Injection
  /*public constructor(public http: HttpClient ) {

  }*/

  private assuranceService = inject(AssuranceService);

  //constructeur
  ngOnInit() {
    this.getAll();
  }

  getAll() {
    this.assuranceService.getAll().subscribe((res) => {
      this.tabAssurance.set(res);
      console.log(res);
    });
  }

  delete(id: number): void {
    this.assuranceService.delete(id).subscribe((res) => {
      this.getAll();
    });
  }
}
