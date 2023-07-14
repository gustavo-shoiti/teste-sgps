export class PesquisaMotivoInativacao {

  _explicitType: string = 'web.PesquisaMotivoInativacao';

  id: number;
  tipoPesquisa: string;
  fkCodcliCadcli: number;
  dataPesquisa: string;
  contato: string;
  resposta1: number;
  resposta2: string;
  resposta3: string;
  resposta3text: string;
  dataEntrada: string;
  dataSaida: string;
  qtdeOs: number;
  osReclamacao: string;

  // Atributos da tabela cadcli
  codigoCliente: number;
  nomeFantasiaCliente: string;
  cpfCnpjCliente: string;


  constructor(id?: number,
      tipoPesquisa?: string,
      fkCodcliCadcli?: number,
      dataPesquisa?: string,
      contato?: string,
      resposta1?: number,
      resposta2?: string,
      resposta3?: string,
      resposta3text?: string,
      dataEntrada?: string,
      dataSaida?: string,
      qtdeOs?: number,
      osReclamacao?: string,
      codigoCliente?: number,
      nomeFantasiaCliente?: string,
      cpfCnpjCliente?: string) {
    this.id = id || 0;
    this.tipoPesquisa = tipoPesquisa || '';
    this.fkCodcliCadcli = fkCodcliCadcli || 0;
    this.dataPesquisa = dataPesquisa || '';
    this.contato = contato || '';
    this.resposta1 = resposta1 || 0;
    this.resposta2 = resposta2 || '';
    this.resposta3 = resposta3 || '';
    this.resposta3text = resposta3text || '';
    this.dataEntrada = dataEntrada || '';
    this.dataSaida = dataSaida || '';
    this.qtdeOs = qtdeOs || 0;
    this.osReclamacao = osReclamacao || '';
    this.osReclamacao = osReclamacao || '';
    this.codigoCliente = codigoCliente || 0;
    this.nomeFantasiaCliente = nomeFantasiaCliente || '';
    this.cpfCnpjCliente = cpfCnpjCliente || '';
  }

}
