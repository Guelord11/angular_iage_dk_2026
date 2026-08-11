import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AssuranceModel } from '../models/assurance-model';
import { AssuranceService } from '../services/assurance-service';
import { TypeModel } from '../models/type-model';
import { TypeService } from '../services/type-service';

@Component({
  selector: 'app-add-assurance',
  imports: [FormsModule, RouterLink],
  templateUrl: './addAssurance.html',
  styleUrl: './assurance.css',
})
export class addAssurance {
  private assuranceService = inject(AssuranceService);
  private typeService = inject(TypeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id = 0;
  assurance: AssuranceModel = {
    id: 0,
    libelle: '',
    montant: '',
    bonus: '',
    type_assurance_id: null,
  };

  tabType = signal<TypeModel[]>([]);

  ngOnInit() {
    this.typeService.getAll().subscribe((res) => this.tabType.set(res));

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = +id;
      this.assuranceService.getById(this.id).subscribe((res) => {
        this.assurance = res;
        this.assurance.montant = parseFloat(res.montant as string);
        this.assurance.bonus = parseFloat(res.bonus as string);
      });
    }
  }

  save() {
    if (this.id) {
      this.assuranceService.update(this.id, this.assurance).subscribe(() => {
        this.router.navigate(['/assurance']);
      });
    } else {
      this.assuranceService.create(this.assurance).subscribe(() => {
        this.router.navigate(['/assurance']);
      });
    }
  }
}
