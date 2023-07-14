export class ProjetoAnaliseRisco {

  _explicitType: string = 'web.ProjetoAnaliseRisco';

  id: Number;
  fkIdProjeto: Number;
  dataIdentificacao: String;
  risco: String;
  fonte: String;
  probabilidade: Number;
  impacto: Number;
  exposicao: Number;
  acao: String;

  constructor(id?: Number,
              fkIdProjeto?: Number,
              dataIdentificacao?: String,
              risco?: String,
              fonte?: String,
              probabilidade?: Number,
              impacto?: Number,
              exposicao?: Number,
              acao?: String) {
    this.id = id || 0;
    this.fkIdProjeto = fkIdProjeto || 0;
    this.dataIdentificacao = dataIdentificacao || '';
    this.risco = risco || '';
    this.fonte = fonte || '';
    this.probabilidade = probabilidade || 0;
    this.impacto = impacto || 0;
    this.exposicao = exposicao || 0;
    this.acao = acao || '';

  }
}
