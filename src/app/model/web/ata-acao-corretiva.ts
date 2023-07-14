export class AtaAcaoCorretiva {

  _explicitType: string = 'web.AtaAcaoCorretiva';

  id: number;
  fkIdUsuario: number;
  dataInclusao: String;
  dataAcaoCorretiva: String;
  fonte: String;
  acao: String;
  status: String;
  responsavel: String;
  dataPrazo: String;
  fkIdProjetoAtivo: number;
  dataFinalizacao: String;
  fkIdWebEquipe: number;
  ocorrencia: String;

  constructor(id?: number,
              fkIdUsuario?: number,
              dataInclusao?: String,
              dataAcaoCorretiva?: String,
              fonte?: string,
              acao?: string,
              status?: String,
              responsavel?: String,
              dataPrazo?: String,
              fkIdProjetoAtivo?: number,
              dataFinalizacao?: string,
              fkIdWebEquipe?: number,
              ocorrencia?: string) {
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
  }

}
