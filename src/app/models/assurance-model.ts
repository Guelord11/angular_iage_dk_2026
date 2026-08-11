import { TypeModel } from './type-model';

export interface AssuranceModel {
  id: number,
  libelle: string,
  montant: number | string,
  bonus: number | string,
  type_assurance_id: number | null,
  type_assurance?: TypeModel | null,
}
