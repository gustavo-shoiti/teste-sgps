import { ControleVisita } from './controle-visita';

export class PesquisaControleVisita {

  _explicitType: String  =  'web.PesquisaControleVisita';

      id: Number;
		  tipoPesquisa:  String;
		  fkCodordPendencia: Number; //Atributo da tabela suptec
		  fkIdUsuario: Number; //Atributo da tabela webUsuario
		  fkIdControleVisita: Number; //Atributo da tabela webControleVisita
		  codParceiro: Number;//Atributo da tabela tipcli
		  dataPesquisa:  String;
		  contato:  String;
		  nota: Number;
		  resposta1:  String;
		  resposta2:  String;
		  resposta3:  String;
		  resposta4:  String;
		  motivoPesquisaIncompa:  String;
		//Atributos da tabela cadcli
		  codigoCliente: Number;
		  nomeFantasiaCliente:  String;
		  cpfCnpjCliente:  String;

		  dataHoraInicio:  String;
		  dataHoraFim:  String;
		  duracaoPesquisa: Number;
		  implantacao:  String;

		  controleVisita: ControleVisita;

		//Atributos da tabela tabven
		  tecnico:  String;

		//Atributo da tabela tipcli
		  nomeParceiro:  String;

		// Atributo Coivo
		// relacionado a TelaListagemPesquisa
		  fkCodordSuptec: Number;
		  fkCodordPendente: Number;
		  maisGostaNoSistema:  String;

  constructor( id?: Number,
     tipoPesquisa?:  String,
     fkCodordPendencia?: Number,
     fkIdUsuario?: Number,
     fkIdControleVisita?: Number,
     codParceiro?: Number,
     dataPesquisa?:  String,
     contato?:  String,
     nota?: Number,
     resposta1?:  String,
     resposta2?:  String,
     resposta3?:  String,
     resposta4?:  String,
     motivoPesquisaIncompa?:  String,
     codigoCliente?: Number,
     nomeFantasiaCliente?:  String,
     cpfCnpjCliente?:  String,
     dataHoraInicio?:  String,
     dataHoraFim?:  String,
     duracaoPesquisa?: Number,
     implantacao?:  String,
     controleVisita?: ControleVisita,
     tecnico?:  String,
     nomeParceiro?:  String,
     fkCodordSuptec?: Number,
     fkCodordPendente?: Number,
     maisGostaNoSistema?:  String) {

    this.id = id || 0;
    this.tipoPesquisa = tipoPesquisa || '';
    this.fkCodordPendencia = fkCodordPendencia || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdControleVisita = fkIdControleVisita || 0;
    this.codParceiro = codParceiro || 0;
    this.dataPesquisa = dataPesquisa || '';
    this.contato = contato || '';
    this.nota = nota || 0;
    this.resposta1 = resposta1 || '';
    this.resposta2 = resposta2 || '';
    this.resposta3 = resposta3 || '';
    this.resposta4 = resposta4 || '';
    this.motivoPesquisaIncompa = motivoPesquisaIncompa || '';
    this.codigoCliente = codigoCliente || 0;
    this.nomeFantasiaCliente = nomeFantasiaCliente || '';
    this.cpfCnpjCliente = cpfCnpjCliente || '';
    this.dataHoraInicio = dataHoraInicio || '';
    this.dataHoraFim = dataHoraFim || '';
    this.duracaoPesquisa = duracaoPesquisa || 0;
    this.implantacao = implantacao || '';
    this.controleVisita = controleVisita || new ControleVisita();
    this.tecnico = tecnico || '';
    this.nomeParceiro = nomeParceiro || '';
    this.fkCodordSuptec = fkCodordSuptec || 0;
    this.fkCodordPendente = fkCodordPendente || 0;
    this.maisGostaNoSistema = maisGostaNoSistema || '';

  }
}
