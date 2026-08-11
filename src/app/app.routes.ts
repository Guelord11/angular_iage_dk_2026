import { Routes } from '@angular/router';
import { Assurance } from './assurance/assurance';
import { addAssurance } from './assurance/addAssurance';
import { Type } from './type/type';
import {addType } from './type/addType';

export const routes: Routes = [
  { path: '', redirectTo: 'assurance', pathMatch: 'full' },

  { path: 'assurance', component: Assurance },
  { path: 'addAssurance', component: addAssurance },
  { path: 'editAssurance/:id', component: addAssurance },
  { path: 'type', component: Type },
  { path: 'addType', component: addType },
  { path: 'editType/:id', component: addType },
];
