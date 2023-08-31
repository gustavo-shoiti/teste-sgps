export class AtaAnaliseRisco {

  _explicitType: string = 'web.AtaAnaliseRisco';

  id: number;
  fkIdUsuario: number;
  fkIdProjetoAtivo: number;
  dataInclusao: string;
  dataIdentificacao: string;
  risco: string;
  ocorrencia: string;
  analise: string;
  situacao: string;
  dataFinalizacao: string;
  idx: number;
  disable: boolean;

  constructor(id?: number,
              fkIdUsuario?: number,
              fkIdProjetoAtivo?: number,
              dataInclusao?: string,
              dataIdentificacao?: string,
              risco?: string,
              ocorrencia?: string,
              analise?: string,
              situacao?: string,
              dataFinalizacao?: string,
              idx?: number,
              disable?: boolean) {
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
    this.idx =idx || 0;
    this.disable = disable || false;
  }

}
