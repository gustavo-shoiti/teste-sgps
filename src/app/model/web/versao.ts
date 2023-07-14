export class Versao {

  _explicitType: string = 'web.Versao';

  id: number;
  idVersao: number;
  dataVersao: string;
  baseline: string;

  constructor(id?: number,
              idVersao?: number,
              dataVersao?: string,
              baseline?: string) {
    this.id = id || 0;
    this.idVersao = idVersao || 0;
    this.dataVersao = dataVersao || '';
    this.baseline = baseline || '';
  }
}
