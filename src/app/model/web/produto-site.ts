export class ProdutoSite {

  _explicitType: string = 'web.ProdutoSite';

  id: Number;
  descricao: String;
  valor: Number;
  prazo: Number;
  consideraEstacoesRetaguarda: String;
  qtdePdvFree: Number;
  valorPdv: Number;
  valorEstacao: Number;

  constructor(id?: Number,
              descricao?: String,
              valor?: Number,
              prazo?: Number,
              consideraEstacoesRetaguarda?: String,
              qtdePdvFree?: Number,
              valorPdv?: Number,
              valorEstacao?: Number,
                        ) {
    this.id = id || 0;
    this.descricao = descricao || '';
    this.valor = valor || 0;
    this.prazo = prazo || 0;
    this.consideraEstacoesRetaguarda = consideraEstacoesRetaguarda || '';
    this.qtdePdvFree = qtdePdvFree || 0;
    this.valorPdv = valorPdv || 0;
    this.valorEstacao = valorEstacao || 0;
  }
}
