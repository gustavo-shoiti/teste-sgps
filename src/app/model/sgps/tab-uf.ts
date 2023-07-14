export class Tabuf {

  _explicitType: string = 'sgps.Tabuf';

  uf94: string;
  nomeuf94: string;
  codibge: string;
  sr_recno: number;

  constructor(uf94?: string,
              nomeuf94?: string,
              codibge?: string,
              sr_recno?: number) {
    this.uf94 = uf94 || '';
    this.nomeuf94 = nomeuf94 || '';
    this.codibge = codibge || '';
    this.sr_recno = sr_recno || 0;
  }

}

