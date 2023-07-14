export class Modatp {
  _explicitType: string = "sgps.Modatp";
  codigo: number;
  descricao: string;
  moduloProduto: string;
  codpro: number;
  sr_recno: number;
  nomeProduto: string;

  constructor(codigo?: number,
              descricao?: string,
              moduloProduto?: string,
              codpro?: number,
              sr_recno?: number,
              nomeProduto?: string) {
    this.codigo = codigo || 0;
    this.descricao = descricao || '';
    this.moduloProduto = moduloProduto || '';
    this.codpro = codpro || 0;
    this.sr_recno = sr_recno || 0;
    this.nomeProduto = nomeProduto || '';
  }
}
