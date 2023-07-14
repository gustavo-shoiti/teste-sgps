export class Suptec {

  _explicitType: string = 'sgps.Suptec';

  	codord: number;
	data: string;
	hora: string;
	codcli: number;
	contato: string;
	observacao: string;
	codsit: number;
	codsitant: number;
	dataversao: string;
	qtdepontos: number;
	codordorig: number;
	codticket: string;
	codtipo: number;
	usufinal: string;
	codprodsg: number;
	codcat: number;
	confordser: string;
	usuaber: string;
	solucao1: string;
	solucao2: string;
	solucao3: string;
	solucao4: string;
	solucao5: string;
	solucao6: string;
	solucao7: string;
	solucaoOS: string;
	solucaoAntigaOS: string;
	descricao1: string;
	descricao2: string;
	descricao3: string;
	descricao4: string;
	descricao5: string;
	descricao6: string;
	descricao7: string;
	descricao8: string;
	descricao9: string;
	descricao10: string;
	descricao11: string;
	descricao12: string;
	descricaoOS: string;
	sr_recno: number;
	outroProc: string;
	integraComTrac: string;
	modulatend: number;
	prioridade: number;
	codordcont: number;
	osproxreto: number;
	osproxcont: number;
  	versao: number;

	constructor(codord: number = 0,
              data?: string,
              hora?: string,
              codcli: number = 0,
              contato: string = "",
              observacao?: string,
              codsit: number = 0,
              codsitant: number = 0,
              dataversao?: string,
              qtdepontos: number = 0,
              codordorig: number = 0,
              codticket?: string,
              codtipo: number = 0,
              usufinal?: string,
              codprodsg: number = 0,
              codcat: number = 0,
              confordser?: string,
              usuaber: string = "",
              solucao1?: string,
              solucao2?: string,
              solucao3?: string,
              solucao4?: string,
              solucao5?: string,
              solucao6?: string,
              solucao7?: string,
              solucaoOS?: string,
              solucaoAntigaOS?: string,
              descricao1: string = "",
              descricao2?: string,
              descricao3?: string,
              descricao4?: string,
              descricao5?: string,
              descricao6?: string,
              descricao7?: string,
              descricao8?: string,
              descricao9?: string,
              descricao10?: string,
              descricao11?: string,
              descricao12?: string,
              descricaoOS?: string,
              sr_recno: number = 0,
              outroProc?: string,
              integraComTrac?: string,
              modulatend: number = 0,
              prioridade: number = 0,
              codordcont: number = 0,
              osproxreto: number = 0,
              osproxcont: number = 0,
              versao: number = 0
		) {
		this.codord = codord;
		this.data = data || '';
		this.hora = hora || '';
		this.codcli = codcli;
		this.contato = contato;
		this.observacao = observacao || '';
		this.codsit = codsit;
		this.codsitant = codsitant;
		this.dataversao = dataversao || '';
		this.qtdepontos = qtdepontos;
		this.codordorig = codordorig;
		this.codticket = codticket || '';
		this.codtipo = codtipo;
		this.usufinal = usufinal || '';
		this.codprodsg = codprodsg;
		this.codcat = codcat;
		this.confordser = confordser || '';
		this.usuaber = usuaber;
		this.solucao1 = solucao1 || '';
		this.solucao2 = solucao2 || '';
		this.solucao3 = solucao3 || '';
		this.solucao4 = solucao4 || '';
		this.solucao5 = solucao5 || '';
		this.solucao6 = solucao6 || '';
		this.solucao7 = solucao7 || '';
		this.solucaoOS = solucaoOS || '';
		this.solucaoAntigaOS = solucaoAntigaOS || '';
		this.descricao1 = descricao1 || '';
		this.descricao2 = descricao2 || '';
		this.descricao3 = descricao3 || '';
		this.descricao4 = descricao4 || '';
		this.descricao5 = descricao5 || '';
		this.descricao6 = descricao6 || '';
		this.descricao7 = descricao7 || '';
		this.descricao8 = descricao8 || '';
		this.descricao9 = descricao9 || '';
		this.descricao10 = descricao10 || '';
		this.descricao11 = descricao11 || '';
		this.descricao12 = descricao12 || '';
		this.descricaoOS = descricaoOS || '';
		this.sr_recno = sr_recno;
		this.outroProc = outroProc || '';
		this.integraComTrac = integraComTrac || '';
		this.modulatend = modulatend;
		this.prioridade = prioridade;
		this.codordcont = codordcont;
		this.osproxreto = osproxreto;
		this.osproxcont = osproxcont;
		this.versao = versao;
	}

}
