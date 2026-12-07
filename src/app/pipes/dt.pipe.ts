import { Pipe, PipeTransform } from '@angular/core';

/** Affiche un prix en dinars tunisiens : 129 → "129,000 DT" */
@Pipe({ name: 'dt' })
export class DtPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return '';
    return value.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) + ' DT';
  }
}
