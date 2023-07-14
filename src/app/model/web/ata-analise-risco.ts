export class AtaAnaliseRisco {

  _explicitType: string = 'web.AtaAnaliseRisco';

  id: number;
  fkIdUsuario: number;
  fkIdProjetoAtivo: number;
  dataInclusao: String;
  dataIdentificacao: String;
  risco: String;
  ocorrencia: String;
  analise: String;
  situacao: String;
  dataFinalizacao: String;

  constructor(id?: number,
              fkIdUsuario?: number,
              fkIdProjetoAtivo?: number,
              dataInclusao?: String,
              dataIdentificacao?: string,
              risco?: string,
              ocorrencia?: String,
              analise?: String,
              situacao?: String,
              dataFinalizacao?: String) {
    this.id = id || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdProjetoAtivo = fkIdProjetoAtivo || 0;
    this.dataInclusao = dataInclusao || '';
    this.dataIdentificacao = dataIdentificacao || '';
    this.risco = risco || '';
    this.ocorrencia = ocorrencia || '';
    this.analise = analise || '';
    this.situacao = situacao || '';
    this.dataFinalizacao = dataFinalizacao || '';
  }

}
