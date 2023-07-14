export class Sala {
  _explicitType: string = "web.Sala";

  id: number;
  descricao: string;
  dataInativacao: string;
  ativo: string;

  constructor(
    id?: number,
    descricao?: string,
    dataInativacao?: string,
    ativo?: string
  ) {
    this.id = id || 0;
    this.descricao = descricao || '';
    this.dataInativacao = dataInativacao || '';
    this.ativo = ativo || '';
  }
}
