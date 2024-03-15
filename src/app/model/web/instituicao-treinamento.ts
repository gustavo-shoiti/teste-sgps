export class InstituicaoTreinamento {

  _explicitType: 'web.InstituicaoTreinamento';

  // INTERNO: string = 'S';
  // EXTERNO: string = 'N';

  id: number;
  nome: string;
  interno: string;

  constructor(id?: number,
              nome?: string,
              interno?: string,
              ) {
    this._explicitType = 'web.InstituicaoTreinamento';
    this.id = id || 0;
    this.nome = nome || '';
    this.interno = interno || '';
  }
}
