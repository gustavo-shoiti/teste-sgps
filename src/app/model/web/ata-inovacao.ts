export class AtaInovacao {

  _explicitType: string = 'web.AtaInovacao';

  id: number;
  fkIdUsuario: number;
  fkIdGrupoEquipeReuniaoMensal: number;
  nomeProjeto: number;
  dataInclusao: String;
  dataInovacao: String;
  fonte: String;
  acao: String;
  status: String;
  responsavel: String;
  dataPrazo: String;
  dataFinalizacao: String;

  constructor(id?: number,
              fkIdUsuario?: number,
              fkIdGrupoEquipeReuniaoMensal?: number,
              nomeProjeto?: number,
              dataInclusao?: String,
              dataInovacao?: String,
              fonte?: String,
              acao?: String,
              status?: String,
              responsavel?: String,
              dataPrazo?: String,
              dataFinalizacao?: String) {
    this.id = id || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdGrupoEquipeReuniaoMensal = fkIdGrupoEquipeReuniaoMensal || 0;
    this.nomeProjeto = nomeProjeto || 0;
    this.dataInclusao = dataInclusao || '';
    this.dataInovacao = dataInovacao || '';
    this.fonte = fonte || '';
    this.acao = acao || '';
    this.status = status || '';
    this.responsavel = responsavel || '';
    this.dataPrazo = dataPrazo || '';
    this.dataFinalizacao = dataFinalizacao || '';
  }
}
