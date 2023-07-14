export class FinanceiroProspeccao {

  _explicitType: string = 'web.FinanceiroProspeccao';

  id: Number;
  fkIdWebProspeccao: Number;
  valorImplantacao: Number;
  valorNfe: Number;
  valorTef: Number;
  formaPagamento: String;
  quantidadeParcela: Number;
  valorParcela: Number;
  fkIdProdutoSite: Number;
  fkIdModuloSite: Number;
  valorNegociacao: Number;
  sistemaNegociado: Number;
  sistemaTabela: Number;

  constructor(id?: Number,
              fkIdWebProspeccao?: Number,
              valorImplantacao?: Number,
              valorNfe?: Number,
              valorTef?: Number,
              formaPagamento?: String,
              quantidadeParcela?: Number,
              valorParcela?: Number,
              fkIdProdutoSite?: Number,
              fkIdModuloSite?: Number,
              valorNegociacao?: Number,
              sistemaNegociado?: Number,
              sistemaTabela?: Number,
              ) {
    this.id= id  || 0;
    this.fkIdWebProspeccao= fkIdWebProspeccao  || 0;
    this.valorImplantacao= valorImplantacao  || 0;
    this.valorNfe= valorNfe  || 0;
    this.valorTef= valorTef  || 0;
    this.formaPagamento= formaPagamento  || '';
    this.quantidadeParcela= quantidadeParcela  || 0;
    this.valorParcela= valorParcela  || 0;
    this.fkIdProdutoSite= fkIdProdutoSite  || 0;
    this.fkIdModuloSite= fkIdModuloSite  || 0;
    this.valorNegociacao= valorNegociacao  || 0;
    this.sistemaNegociado= sistemaNegociado  || 0;
    this.sistemaTabela= sistemaTabela  || 0;
  }
}
