export class Funcao {

  _explicitType: string = 'web.Funcao';
  id: number;
  nome: string;
  linkTrac: string;

  constructor(id?: number,
              nome?: string,
              linkTrac?: string) {
    this.id = id || 0;
    this.nome = nome || '';
    this.linkTrac = linkTrac || '';
  }
}
