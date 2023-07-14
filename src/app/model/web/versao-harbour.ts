export class VersaoHarbour {

  _explicitType: string = 'web.VersaoHarbour';

  id: number;
  nomeVersao: string; //super ok, ok, beta, trunk
  descricaoVersao: string; //data

  constructor(id?: number,
              nomeVersao?: string,
              descricaoVersao?: string) {
    this.id = id || 0;
    this.nomeVersao = nomeVersao || '';
    this.descricaoVersao = descricaoVersao || '';
  }
}
