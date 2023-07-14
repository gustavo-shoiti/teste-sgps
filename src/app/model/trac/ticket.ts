import { TicketPontoAlterado } from '../web/ticket-ponto-alterado';

export class Ticket {

	static TIPO_ATA: string = "Ata";
	static STATUS_NEW: string = "new";
	static TIPO_NP: string = "N.P.";
	static STATUS_CLOSED: string = "closed";
	static TIPO_TAREFA: string = "Tarefa";
	static TIPO_ERRO: string = "Erro";
	static TIPO_ERRO_PARADA: string = "Erro (parada)";
	static TIPO_ERRO_RETORNO: string = "Erro (Retorno)";

	_explicitType: string = 'trac.Ticket';

	id: number;
	produto: string;
	pontos: number;
	produtividade: number;
	pontosRetrabalho: number;
	sprint: number;
	idTecnico: number;
	requisito: string;
	tarefa: string;
	superiores: Array<any>;
	inferiores: Array<any>;
	analise: string;
	observacao: string;
	osCorrecao: number;
	checkSp1: boolean;
	checkSp2: boolean;
	check: boolean;
	check2: boolean;
	permiteSelecionar: boolean;
	rastreabilidadeInserida: boolean;
	exportacao: string;
	dadosSpeed: string;
	dadosTrac: string;
	alteraDescricao: string;

/* Atributos para tabela trac.ticket */
	type: string;
	time: string;
	changetime: string;
	component: string;
	severity: string;
	priority: string;
	owner: string;
	ownerOld: string;
	reporter: string;
	cc: string;
	version: string;
	versiongit: string;
	milestone: string;
	status: String;
	statusOld: string;
	resolution: string;
	summary: string;
	description: string;
	keywords: string;
	totalEmHoras: string;
	revisaoOrigemRetorno: string;
	ticketOrigemRetorno: string;
	releaseNotes: string;
	pesoPlanejadoTeste: string;
/* Atributos para tabela trac.ticket_custom */
	sla: string;
	motivo: string;
	tipoRetrabalho: string;
	observacaoRetrabalho: string;
	revisarManual: string;
	localErro: string;
	ordemPrioridade: number;
/* Atributos para tabela trac.ticket_change */
	data: string;
	usuario: string;
	comentario: string;
	campo: string;
	comentarios: string;

/* Atributos para tabela protec */
	idProtec: number;
	tecnico: number;
	nomeTecnico: string;

/* Atributos para tabela suptec */
	sitant: number;
	nomeSituacao: string;

/* Atributos para a tabela modatp*/
	descricaoModulo: string;

/* Atributos para tabela webOrdemServicoAnexo */
	anexo: Array<any>;
	assinaturas: string;
	ticketPontoAlterado: TicketPontoAlterado;

/* Atributos para tabela ticket_change */
	testadoPor: string;
	teste: string;

	constructor(id: number = 0 ,
				produto?: string,
				pontos: number = 0,
				produtividade: number = 0,
				pontosRetrabalho: number = 0,
				sprint: number = 0,
				idTecnico?: number,
				requisito?: string,
				tarefa?: string,
				superiores?: Array<any>,
				inferiores?: Array<any>,
				analise?: string,
				observacao?: string,
				osCorrecao: number = 0,
				checkSp1?: boolean,
				checkSp2?: boolean,
				check?: boolean,
				check2?: boolean,
				permiteSelecionar?: boolean,
				rastreabilidadeInserida?: boolean,
				exportacao?: string,
				dadosSpeed?: string,
				dadosTrac?: string,
				alteraDescricao?: string,
				type?: string,
				time?: string,
				changetime?: string,
				component?: string,
				severity?: string,
				priority?: string,
				owner?: string,
				ownerOld?: string,
				reporter?: string,
				cc?: string,
				version?: string,
				versiongit?: string,
				milestone?: string,
				status?: string,
				statusOld?: string,
				resolution?: string,
				summary?: string,
				description?: string,
				keywords?: string,
				totalEmHoras?: string,
				revisaoOrigemRetorno?: string,
				ticketOrigemRetorno?: string,
				releaseNotes?: string,
				pesoPlanejadoTeste?: string,
				sla?: string,
				motivo?: string,
				tipoRetrabalho?: string,
				observacaoRetrabalho?: string,
				revisarManual?: string,
				localErro?: string,
				ordemPrioridade: number = 0,
				data?: string,
				usuario?: string,
				comentario?: string,
				campo?: string,
				comentarios?: string,
				idProtec: number = 0,
				tecnico: number = 0,
				nomeTecnico?: string,
				sitant?: number,
				nomeSituacao?: string,
				descricaoModulo?: string,
				anexo?: Array<any>,
				assinaturas?: string,
				ticketPontoAlterado: TicketPontoAlterado = Object.assign(new TicketPontoAlterado()),
				testadoPor?: string,
				teste?: string
		) {
		this.id = id;
		this.produto = produto || '';
		this.pontos = pontos || 0;
		this.produtividade = produtividade || 0;
		this.pontosRetrabalho = pontosRetrabalho || 0;
		this.sprint = sprint || 0;
		this.idTecnico = idTecnico || 0;
		this.requisito = requisito || '';
		this.tarefa = tarefa || '';
		this.superiores = superiores || [];
		this.inferiores = inferiores || [];
		this.analise = analise || '';
		this.observacao = observacao || '';
		this.osCorrecao = osCorrecao || 0;
		this.checkSp1 = checkSp1 || false;
		this.checkSp2 = checkSp2 || false;
		this.check = check ||false;
		this.check2 = check2 || false;
		this.permiteSelecionar = permiteSelecionar || false;
		this.rastreabilidadeInserida = rastreabilidadeInserida || false;
		this.exportacao = exportacao || '';
		this.dadosSpeed = dadosSpeed || '';
		this.dadosTrac = dadosTrac || '';
		this.alteraDescricao = alteraDescricao || '';
		this.type = type || '';
		this.time = time || '';
		this.changetime = changetime || '';
		this.component = component || '';
		this.severity = severity || '';
		this.priority = priority || '';
		this.owner = owner || '';
		this.ownerOld = ownerOld || '';
		this.reporter = reporter || '';
		this.cc = cc || '';
		this.version = version || '';
		this.versiongit = versiongit || '';
		this.milestone = milestone || '';
		this.status = status || '';
		this.statusOld = statusOld || '';
		this.resolution = resolution || '';
		this.summary = summary || '';
		this.description = description || '';
		this.keywords = keywords || '';
		this.totalEmHoras = totalEmHoras || '';
		this.revisaoOrigemRetorno = revisaoOrigemRetorno || '';
		this.ticketOrigemRetorno = ticketOrigemRetorno || '';
		this.releaseNotes = releaseNotes || '';
		this.pesoPlanejadoTeste = pesoPlanejadoTeste || '';
		this.sla = sla || '';
		this.motivo = motivo || '';
		this.tipoRetrabalho = tipoRetrabalho || '';
		this.observacaoRetrabalho = observacaoRetrabalho || '';
		this.revisarManual = revisarManual || '';
		this.localErro = localErro || '';
		this.ordemPrioridade = ordemPrioridade || 0;
		this.data = data || '';
		this.usuario = usuario || '';
		this.comentario = comentario || '';
		this.campo = campo || '';
		this.comentarios = comentarios || '';
		this.idProtec = idProtec || 0;
		this.tecnico = tecnico || 0;
		this.nomeTecnico = nomeTecnico || '';
		this.sitant = sitant || 0;
		this.nomeSituacao = nomeSituacao || '';
		this.descricaoModulo = descricaoModulo || '';
		this.anexo = anexo || [];
		this.assinaturas = assinaturas || '';
		this.ticketPontoAlterado = ticketPontoAlterado || 0;
		this.testadoPor = testadoPor || '';
		this.teste = teste || '';
	}

}
