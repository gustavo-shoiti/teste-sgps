export class Rede {
  _explicitType: string = "web.Rede";

  id: number;
  codigo: number;
  descricao: string;

  constructor(
    id?: number,
    codigo?: number,
    descricao?: string
  ) {
    this.id = id || 0;
    this.codigo = codigo || 0;
    this.descricao = descricao || '';
  }
}
