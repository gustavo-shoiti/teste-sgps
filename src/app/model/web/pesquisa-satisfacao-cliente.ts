export class PesquisaSatisfacaoCliente {

  _explicitType: string = 'web.PesquisaSatisfacaoCliente';

    id: number;
    tipoPesquisa: String;
    fkCodordPendencia: number; //FK da tabela suptec
    fkIdUsuario: number; //FK da tabela webUsuario
    fkCodcliCadcli: number; //FK da tabela cadcli
    codParceiro: number; //Tabela tipcli
    nomeParceiro: String;
    dataPesquisa: string;
    contato: String;
    nota: Number;
    resposta1: String;
    resposta2: String;
    resposta3: String;
    resposta4: String;
    resposta5: String;
    resposta6: String;
    motivoPesquisaIncompleta: String;
    maisGostaNoSistema: String;
  //Atributos da tabela cadcli
    codigoCliente: number;
    nomeFantasiaCliente: String;
    cpfCnpjCliente: String;

    dataHoraInicio: String;
    dataHoraFim: String;
    duracaoPesquisa: Number;
    implantacao: String;
    pesquisaCompleta: String;

  // Atributo Coletivo
  // relacionado a TelaListagemPesquisa
    fkCodordSuptec: number;
    fkCodordPendente: number;
    tecnico: String;


  constructor(id?: number,
              tipoPesquisa?: String,
              fkCodordPendencia?: number,
              fkIdUsuario?: number,
              fkCodcliCadcli?: number,
              codParceiro?: number,
              nomeParceiro?: String,
              dataPesquisa?: string,
              contato?: String,
              nota?: Number,
              resposta1?: String,
              resposta2?: String,
              resposta3?: String,
              resposta4?: String,
              resposta5?: String,
              resposta6?: String,
              motivoPesquisaIncompleta?: String,
              maisGostaNoSistema?: String,
              codigoCliente?: number,
              nomeFantasiaCliente?: String,
              cpfCnpjCliente?: String,
              dataHoraInicio?: String,
              dataHoraFim?: String,
              duracaoPesquisa?: Number,
              implantacao?: String,
              pesquisaCompleta?: String,
              fkCodordSuptec?: number,
              fkCodordPendente?: number,
              tecnico?: String) {
    this.id = id || 0;
    this.tipoPesquisa = tipoPesquisa || '';
    this.fkCodordPendencia = fkCodordPendencia || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkCodcliCadcli = fkCodcliCadcli || 0;
    this.codParceiro = codParceiro || 0;
    this.nomeParceiro = nomeParceiro || '';
    this.dataPesquisa = dataPesquisa || '';
    this.contato = contato || '';
    this.nota = nota || 0;
    this.resposta1 = resposta1 || '';
    this.resposta2 = resposta2 || '';
    this.resposta3 = resposta3 || '';
    this.resposta4 = resposta4 || '';
    this.resposta5 = resposta5 || '';
    this.resposta6 = resposta6 || '';
    this.motivoPesquisaIncompleta = motivoPesquisaIncompleta || '';
    this.maisGostaNoSistema = maisGostaNoSistema || '';
    this.codigoCliente = codigoCliente || 0;
    this.nomeFantasiaCliente = nomeFantasiaCliente || '';
    this.cpfCnpjCliente = cpfCnpjCliente || '';
    this.dataHoraInicio = dataHoraInicio || '';
    this.dataHoraFim = dataHoraFim || '';
    this.duracaoPesquisa = duracaoPesquisa || 0;
    this.implantacao = implantacao || '';
    this.pesquisaCompleta = pesquisaCompleta || '';
    this.fkCodordSuptec = fkCodordSuptec || 0;
    this.fkCodordPendente = fkCodordPendente || 0;
    this.tecnico = tecnico || '';
  }

}
