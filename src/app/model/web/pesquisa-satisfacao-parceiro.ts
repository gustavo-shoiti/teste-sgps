export class PesquisaSatisfacaoParceiro {

  _explicitType: string = 'web.PesquisaSatisfacaoParceiro';

    id: number;
		tipoPesquisa: String;
		fkCodordPendencia: number; //FK da tabela suptec
		fkIdUsuario: number; //FK da tabela webUsuario
		fkCodtpTipCli: number; //FK da tabela cadcli
		dataPesquisa: String;
		contato: String;
		notaprop: Number;
		respostaprop1: String;
		respostaprop2: String;
		respostaprop3: String;
		respostaprop4: String;
		respostaprop5: String;
		respostaprop6: String;
		respostaprop7: String;
		respostaprop8: String;
		respostaprop9: String;
		maisGostaNoSistema: String;
		notacont: Number;
		respostacont1: String;
		respostacont2: String;
		respostacont3: String;
		respostacont4: String;
		respostacont5: String;
		respostacont6: String;
		nota: Number;
		nomeFantasiaParceiro: String;
		motivoPesquisaIncompleta: String;

		//Evitar dar erro na listagem
		dataHoraInicio: String;
		dataHoraFim: String;
		//Preencher na listagem certo para não ficar modificando o labelField
		duracaoPesquisa: Number = 0;
		codigoCliente: number;
		nomeFantasiaCliente: String;
		tecnico: String;

		// Atributo Coletivo
		// relacionado a TelaListagemPesquisa
		fkCodordSuptec: number;
		fkCodordPendente: number;
		cpfCnpjCliente: String;


  	constructor(id?: number,
				tipoPesquisa?: String,
				fkCodordPendencia?: number,
				fkIdUsuario?: number,
				fkCodtpTipCli?: number,
				dataPesquisa?: String,
				contato?: String,
				notaprop?: Number,
				respostaprop1?: String,
				respostaprop2?: String,
				respostaprop3?: String,
				respostaprop4?: String,
				respostaprop5?: String,
				respostaprop6?: String,
				respostaprop7?: String,
				respostaprop8?: String,
				respostaprop9?: String,
				maisGostaNoSistema?: String,
				notacont?: Number,
				respostacont1?: String,
				respostacont2?: String,
				respostacont3?: String,
				respostacont4?: String,
				respostacont5?: String,
				respostacont6?: String,
				nota?: Number,
				nomeFantasiaParceiro?: String,
				motivoPesquisaIncompleta?: String,
				dataHoraInicio?: String,
				dataHoraFim?: String,
				duracaoPesquisa?: Number,
				codigoCliente?: number,
				nomeFantasiaCliente?: String,
				tecnico?: String,
				fkCodordSuptec?: number,
				fkCodordPendente?: number,
				cpfCnpjCliente?: String,
              ) {
		this.id =id || 0;
		this.tipoPesquisa= tipoPesquisa || '';
		this.fkCodordPendencia= fkCodordPendencia || 0;
		this.fkIdUsuario= fkIdUsuario || 0;
		this.fkCodtpTipCli= fkCodtpTipCli || 0;
		this.dataPesquisa= dataPesquisa || '';
		this.contato= contato || '';
		this.notaprop= notaprop || 0;
		this.respostaprop1= respostaprop1 || '';
		this.respostaprop2= respostaprop2 || '';
		this.respostaprop3= respostaprop3 || '';
		this.respostaprop4= respostaprop4 || '';
		this.respostaprop5= respostaprop5 || '';
		this.respostaprop6= respostaprop6 || '';
		this.respostaprop7= respostaprop7 || '';
		this.respostaprop8= respostaprop8 || '';
		this.respostaprop9= respostaprop9 || '';
		this.maisGostaNoSistema= maisGostaNoSistema || '';
		this.notacont= notacont || 0;
		this.respostacont1= respostacont1 || '';
		this.respostacont2= respostacont2 || '';
		this.respostacont3= respostacont3 || '';
		this.respostacont4= respostacont4 || '';
		this.respostacont5= respostacont5 || '';
		this.respostacont6= respostacont6 || '';
		this.nota= nota || 0;
		this.nomeFantasiaParceiro= nomeFantasiaParceiro || '';
		this.motivoPesquisaIncompleta= motivoPesquisaIncompleta || '';
		this.dataHoraInicio= dataHoraInicio || '';
		this.dataHoraFim= dataHoraFim || '';
		this.duracaoPesquisa= duracaoPesquisa || 0;
		this.codigoCliente= codigoCliente || 0;
		this.nomeFantasiaCliente= nomeFantasiaCliente || '';
		this.tecnico= tecnico || '';
		this.fkCodordSuptec= fkCodordSuptec || 0;
		this.fkCodordPendente= fkCodordPendente || 0;
		this.cpfCnpjCliente= cpfCnpjCliente || '';
  }

}
