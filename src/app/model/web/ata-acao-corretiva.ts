export class AtaAcaoCorretiva {

  _explicitType: string = 'web.AtaAcaoCorretiva';

  id: number;
  fkIdUsuario: number;
  dataInclusao: string;
  dataAcaoCorretiva: string;
  fonte: string;
  acao: string;
  status: string;
  responsavel: string;
  dataPrazo: string;
  fkIdProjetoAtivo: number;
  dataFinalizacao: string;
  fkIdWebEquipe: number;
  ocorrencia: string;
  idx: number;
  disable: boolean;

  constructor(id?: number,
              fkIdUsuario?: number,
              dataInclusao?: string,
              dataAcaoCorretiva?: string,
              fonte?: string,
              acao?: string,
              status?: string,
              responsavel?: string,
              dataPrazo?: string,
              fkIdProjetoAtivo?: number,
              dataFinalizacao?: string,
              fkIdWebEquipe?: number,
              ocorrencia?: string,
              idx?: number,
              disable?: boolean) {
    this.id = id || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.dataInclusao = dataInclusao  || '';
    this.dataAcaoCorretiva = dataAcaoCorretiva || '';
    this.fonte = fonte || '';
    this.acao = acao || '';
    this.status = status || '';
    this.responsavel = responsavel || '';
    this.dataPrazo = dataPrazo || '';
    this.fkIdProjetoAtivo = fkIdProjetoAtivo || 0;
    this.dataFinalizacao = dataFinalizacao || '';
    this.fkIdWebEquipe = fkIdWebEquipe || 0;
    this.ocorrencia = ocorrencia || '';
    this.idx =idx || 0;
    this.disable = disable || false;
  }

}
