export class PesquisaFinalizacaoImplantacao {

  _explicitType: string = 'web.PesquisaFinalizacaoImplantacao';

  id: Number;
  tipoPesquisa: String;
  dataPesquisa: String;
  fkCodcliCadcli: Number;
  fkCodord: Number;
  fkCodigoProduto: Number;
  fkIdUsuario: Number;
  fkIdTecnico: Number;
  contato: String;
  resposta1: String;
  resposta2: String;
  resposta3: String;
  resposta3Complemento: String;
  resposta6: String;
  resposta7: String;
  maisGostaNoSistema: String;
  justificativaAnexo: String;
  nota: Number;
  notaTecnico: Number;

  // Atributos da tabela cadcli
  codigoCliente: Number;
  nomeFantasiaCliente: String;
  cpfCnpjCliente: String;

  // Atributo Coletivo
  // relacionado a TelaListagemPesquisa
  motivoPesquisaIncompleta: String;
  fkCodordSuptec: Number;
  fkCodordPendencia: Number;
  tecnico: Number;
  duracaoPesquisa: Number;
  dataHoraInicio: Number;
  dataHoraFim: Number;


  constructor(id?: Number,
    tipoPesquisa?: String,
    dataPesquisa?: String,
    fkCodcliCadcli?: Number,
    fkCodord?: Number,
    fkCodigoProduto?: Number,
    fkIdUsuario?: Number,
    fkIdTecnico?: Number,
    contato?: String,
    resposta1?: String,
    resposta2?: String,
    resposta3?: String,
    resposta3Complemento?: String,
    resposta6?: String,
    resposta7?: String,
    maisGostaNoSistema?: String,
    justificativaAnexo?: String,
    nota?: Number,
    notaTecnico?: Number,
    codigoCliente?: Number,
    nomeFantasiaCliente?: String,
    cpfCnpjCliente?: String,
    motivoPesquisaIncompleta?: String,
    fkCodordSuptec?: Number,
    fkCodordPendencia?: Number,
    tecnico?: Number,
    duracaoPesquisa?: Number,
    dataHoraInicio?: Number,
    dataHoraFim?: Number) {

      this.id = id || 0;
      this.tipoPesquisa = tipoPesquisa || '';
      this.dataPesquisa = dataPesquisa || '';
      this.fkCodcliCadcli = fkCodcliCadcli || 0;
      this.fkCodord = fkCodord || 0;
      this.fkCodigoProduto = fkCodigoProduto || 0;
      this.fkIdUsuario = fkIdUsuario || 0;
      this.fkIdTecnico = fkIdTecnico || 0;
      this.contato = contato || '';
      this.resposta1 = resposta1 || '';
      this.resposta2 = resposta2 || '';
      this.resposta3 = resposta3 || '';
      this.resposta3Complemento = resposta3Complemento || '';
      this.resposta6 = resposta6 || '';
      this.resposta7 = resposta7 || '';
      this.maisGostaNoSistema = maisGostaNoSistema || '';
      this.justificativaAnexo = justificativaAnexo || '';
      this.nota = nota || 0;
      this.notaTecnico = notaTecnico || 0;
      this.codigoCliente = codigoCliente || 0;
      this.nomeFantasiaCliente = nomeFantasiaCliente || '';
      this.cpfCnpjCliente = cpfCnpjCliente || '';
      this.motivoPesquisaIncompleta = motivoPesquisaIncompleta || '';
      this.fkCodordSuptec = fkCodordSuptec || 0;
      this.fkCodordPendencia = fkCodordPendencia || 0;
      this.tecnico = tecnico || 0;
      this.duracaoPesquisa = duracaoPesquisa || 0;
      this.dataHoraInicio = dataHoraInicio || 0;
      this.dataHoraFim = dataHoraFim || 0;
  }

}
