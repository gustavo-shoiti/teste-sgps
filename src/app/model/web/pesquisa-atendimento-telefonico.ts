import { OrdemServico } from './ordem-servico';

export class PesquisaAtendimentoTelefonico {

  _explicitType: string = 'web.PesquisaAtendimentoTelefonico';

  id: number;
  tipoPesquisa: String;
  fkCodordSuptec: number; //Atributo da tabela suptec
  fkCodordPendencia: number; //Atributo da tabela suptec
  fkIdUsuario: number; //Atributo da tabela webUsuario
  dataPesquisa: String;
  contato: String;
  nota: Number;
  resposta1: String;
  resposta2: String;
  resposta3: String;
  resposta4: String;
  ordemServico: OrdemServico;
  notaAtendente: Number;
  motivoAtendente: String;
  motivoPesquisaIncompleta: String;
  //Atributos da tabela cadcli
  codigoCliente: number;
  nomeFantasiaCliente: String;
  razaoSocialCliente: String;
  cpfCnpjCliente: String;

  dataHoraInicio: String;
  dataHoraFim: String;
  duracaoPesquisa: Number;

  //Atributos da tabela tabven
  tecnico: String;

  // Atributo Coletivo
  // relacionado a TelaListagemPesquisa
  fkCodordPendente: number;
  maisGostaNoSistema: String;

  constructor(id?: number,
    tipoPesquisa?: String,
    fkCodordSuptec?: number,
    fkCodordPendencia?: number,
    fkIdUsuario?: number,
    dataPesquisa?: String,
    contato?: String,
    nota?: Number,
    resposta1?: String,
    resposta2?: String,
    resposta3?: String,
    resposta4?: String,
    ordemServico?: OrdemServico,
    notaAtendente?: Number,
    motivoAtendente?: String,
    motivoPesquisaIncompleta?: String,
    codigoCliente?: number,
    nomeFantasiaCliente?: String,
    razaoSocialCliente?: String,
    cpfCnpjCliente?: String,
    dataHoraInicio?: String,
    dataHoraFim?: String,
    duracaoPesquisa?: Number,
    tecnico?: String,
    fkCodordPendente?: number,
    maisGostaNoSistema?: String) {
      this.id = id || 0;
      this.tipoPesquisa = tipoPesquisa || '';
      this.fkCodordSuptec = fkCodordSuptec || 0;
      this.fkCodordPendencia = fkCodordPendencia || 0;
      this.fkIdUsuario = fkIdUsuario || 0;
      this.dataPesquisa = dataPesquisa || '';
      this.contato = contato || '';
      this.nota = nota || 0;
      this.resposta1 = resposta1 || '';
      this.resposta2 = resposta2 || '';
      this.resposta3 = resposta3 || '';
      this.resposta4 = resposta4 || '';
      this.ordemServico = ordemServico || new OrdemServico();
      this.notaAtendente = notaAtendente || 0;
      this.motivoAtendente = motivoAtendente || '';
      this.motivoPesquisaIncompleta = motivoPesquisaIncompleta || '';
      this.codigoCliente = codigoCliente || 0;
      this.nomeFantasiaCliente = nomeFantasiaCliente || '';
      this.razaoSocialCliente = razaoSocialCliente || '';
      this.cpfCnpjCliente = cpfCnpjCliente || '';
      this.dataHoraInicio = dataHoraInicio || '';
      this.dataHoraFim = dataHoraFim  || '';
      this.duracaoPesquisa = duracaoPesquisa || 0;
      this.tecnico = tecnico || '';
      this.fkCodordPendente = fkCodordPendente || 0;
      this.maisGostaNoSistema = maisGostaNoSistema || '';
  }
}
