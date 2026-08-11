import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TypeModel } from '../models/type-model';
import { TypeService } from '../services/type-service';

@Component({
  selector: 'app-add-type',
  imports: [FormsModule, RouterLink],
  templateUrl: './addType.html',
  styleUrl: './type.css',
})
export class addType {
  private typeService = inject(TypeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id = 0;
  type: TypeModel = { id: 0, libelle: '' };

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = +id;
      this.typeService.getById(this.id).subscribe((res) => {
        this.type = res;
      });
    }
  }

  save() {
    if (this.id) {
      this.typeService.update(this.id, this.type).subscribe(() => {
        this.router.navigate(['/type']);
      });
    } else {
      this.typeService.create(this.type).subscribe(() => {
        this.router.navigate(['/type']);
      });
    }
  }
}
