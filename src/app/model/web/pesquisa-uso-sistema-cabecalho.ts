import { PesquisaUsoSistema } from './pesquisa-uso-sistema';
import { Cadcli } from "../sgps/cadcli";
import { Sgscli } from "../sgps/sgscli";

export class PesquisaUsoSistemaCabecalho {

  _explicitType: string = 'web.PesquisaUsoSistemaCabecalho';
  
  id: number;
  fkCodcliCadcli: number; //FK da tabela cadcli
  fkIdUsuario: number; //FK da tabela webUsuario
  codParceiro: number; //Tabela tipcli
  nomeParceiro: string;
  contato: string;
  dataPesquisa: string;
  temConsultoria: string;
  consultoria: string;
  regimeFiscal: string;
		//Atributos da tabela cadcli
  codigoCliente: number;
  nomeFantasiaCliente: string;
  cpfCnpjCliente: string;
		
  nomeResponsavel: string; //tabven: nome
  parceiro: string; //tipcli: desctipo
		
  cadcli: Cadcli;
  sgscli: Sgscli;
  pesquisaUsoSistema: PesquisaUsoSistema;

  constructor (
              fkCodcliCadcli?: number,
              fkIdUsuario?: number,
              codParceiro?: number,
              nomeParceiro?: string,
              contato?: string,
              dataPesquisa?: string,
              temConsultoria?: string,
              consultoria?: string,
              regimeFiscal?: string,
              codigoCliente?: number,
              nomeFantasiaCliente?: string,
              cpfCnpjCliente?: string,
              nomeResponsavel?: string,
              parceiro?: string,
  ) {
    this.cadcli = new Cadcli();
    this.sgscli = new Sgscli();
    this.pesquisaUsoSistema = new PesquisaUsoSistema();
    this.id = 0;
    
    this.fkCodcliCadcli = fkCodcliCadcli || 0;
    this.fkIdUsuario = fkIdUsuario || 0; 
    this.codParceiro = codParceiro || 0;
    this.nomeParceiro = nomeParceiro || '';
    this.contato = contato || '';
    this.dataPesquisa = dataPesquisa || '';
    this.temConsultoria = temConsultoria || '';
    this.consultoria = consultoria || '';
    this.regimeFiscal = regimeFiscal || '';
	  this.codigoCliente = codigoCliente || 0;
    this.nomeFantasiaCliente = nomeFantasiaCliente || '';
    this.cpfCnpjCliente = cpfCnpjCliente || '';
    this.nomeResponsavel = nomeResponsavel || '';
    this.parceiro = parceiro || '';
  }
}
