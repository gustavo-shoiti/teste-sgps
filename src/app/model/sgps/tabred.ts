export class Tabred {

  _explicitType: string = 'sgps.Tabred';

  codigo: number;
  descricao: string;
  sr_recno: string;

  constructor(codigo?: number,
              descricao?: string,
              sr_recno?: string) {
    this.codigo = codigo || 0;
    this.descricao = descricao || '';
    this.sr_recno = sr_recno || '';
  }
}
