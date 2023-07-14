import {OrdemServicoChecklist} from './ordem-servico-checklist';
import {TicketHistorico} from './ticket-historico';

import {Cliente} from '../sgps/cliente';
import {Ordprev} from '../sgps/ordprev';
import {Protec}  from '../sgps/protec';
import {Suptec}  from '../sgps/suptec';

import {Ticket}  from '../trac/ticket'

export class OrdemServico {

	_explicitType: string = "web.OrdemServico";

	id: number;
	detalhesAtendimento: string;
	detalhesCliente: string;
	alertaBug: number;
	//Atributo usado na tela de Checklist do Suporte
	detalhesAtendimentoAntigo: string;
	suptec: Suptec;
	protec: Protec;
	ordprev: Ordprev;
	cliente: Cliente;
	tipoAtendimento: string;
	cidade: string;
	estado: string;
	categoria: string;
	categoriaDescrita: string;
	descricaoSituacao: string;
	nomeTecnico: string;
	codigoTecnico: number;
	produto: string;
	fkIdProduto: number;
	modulo: string;
	usuarioLogado: number;

	responsavel: string;
	numberegraComTrac: string;
	atualizaProtec: string;
	atualizaTicketHistorico: string;
	atualizaCategoriaHistorico: string;
	ultimoHistorico: TicketHistorico;
	ticket: Ticket;

	descricaoOS: string;
	data: string;
	dataUltimaModificacao: string;
	dataSituacao: string;
	hora: string;
	fkIdOrdemServicoChecklist: number;
	ordemServicoChecklist: OrdemServicoChecklist;

	retorno: string;
	continuacao: string;
	ultimoAtendimento: string;
	dataUltimoAtendimento: string;
	dataAberturaOs: string;
	dataFechamentoOs: string;

	primeiroProtec: number;
	ultimoProtec: number;
	fkIdTicketHistoricoAbertura: number;
	fkIdPrimeiroTicketHistorico: number;
	fkIdUltimoTicketHistorico: number;

	dataPreenchimento: string;
	osRetornoCliente: Array<any>;
	sla: string;
	slaPrazo: string;

	fkIdOrdemServicoSG: number;
	parceiro: string;
	contatoParceiro: string;

	classificacao: string;

	pontos: number;

	pastaSGPSWeb: string;

	qtdeConsulta: string;
	qtdeDependente: string;

	/* Flags */
	check: boolean;
	reabrirOsQueGerouRetorno: string;
	reabrirOs: boolean;
	impresaoCheck: boolean;
	abrirOSParaSG: boolean;
	idVinculo: number;
	vinculoOS: string;
	tecnicoAgendamentoNotificacao: string;

	prazoOS: string;
	prazoAtrasado: boolean;
	versaoTicketDesatualizado: boolean;
	testado: string;
	departamento: string;

	salvoAutomatico: string;
	tipoPlanejadoTeste: string;
	pesoPanejamentoTesteValue: string;

	versao: number;

	constructor(id: number = 0,
				detalhesAtendimento: string = "",
				detalhesCliente: string = "",
				alertaBug: number = 0,
				detalhesAtendimentoAntigo?: string,
				suptec: Suptec = Object.assign(new Suptec()),
				protec: Protec = Object.assign(new Protec()),
				ordprev: Ordprev = Object.assign(new Ordprev()),
				cliente: Cliente = Object.assign(new Cliente()),
				tipoAtendimento: string = "",
				cidade?: string,
				estado?: string,
				categoria?: string,
				categoriaDescrita?: string,
				descricaoSituacao?: string,
				nomeTecnico?: string,
				codigoTecnico: number = 0,
				produto?: string,
				fkIdProduto: number = 0,
				modulo?: string,
				usuarioLogado: number = 0,
				responsavel?: string,
				numberegraComTrac?: string,
				atualizaProtec?: string,
				atualizaTicketHistorico?: string,
				atualizaCategoriaHistorico?: string,
				ultimoHistorico: TicketHistorico = Object.assign(new TicketHistorico()),
				ticket: Ticket = Object.assign(new Ticket()),
				descricaoOS?: string,
				data?: string,
				dataUltimaModificacao?: string,
				dataSituacao?: string,
				hora?: string,
				fkIdOrdemServicoChecklist: number = 0,
				ordemServicoChecklist: OrdemServicoChecklist = Object.assign(new OrdemServicoChecklist()),
				retorno?: string,
				continuacao?: string,
				ultimoAtendimento?: string,
				dataUltimoAtendimento?: string,
				dataAberturaOs?: string,
				dataFechamentoOs?: string,
				primeiroProtec: number = 0,
				ultimoProtec: number = 0,
				fkIdTicketHistoricoAbertura: number = 0,
				fkIdPrimeiroTicketHistorico: number = 0,
				fkIdUltimoTicketHistorico: number = 0,
				dataPreenchimento?: string,
				osRetornoCliente?: Array<any>,
				sla?: string,
				slaPrazo?: string,
				fkIdOrdemServicoSG: number = 0,
				parceiro?: string,
				contatoParceiro: string = "N",
				classificacao?: string,
				pontos: number = 0,
				pastaSGPSWeb?: string,
				qtdeConsulta?: string,
				qtdeDependente?: string,
				check: boolean = true,
				reabrirOsQueGerouRetorno?: string,
				reabrirOs?: boolean,
				impresaoCheck?: boolean,
				abrirOSParaSG?: boolean,
				idVinculo: number = 0,
				vinculoOS?: string,
				tecnicoAgendamentoNotificacao?: string,
				prazoOS?: string,
				prazoAtrasado?: boolean,
				versaoTicketDesatualizado?: boolean,
				testado?: string,
				departamento?: string,
				salvoAutomatico: string = " TELA DE CADASTRO ",
				tipoPlanejadoTeste: string = "",
				pesoPanejamentoTesteValue?: string,
				versao: number = 0
		) {
		this.id = id;
		this.detalhesAtendimento = detalhesAtendimento;
		this.detalhesCliente = detalhesCliente;
		this.alertaBug = alertaBug;
		this.detalhesAtendimentoAntigo = detalhesAtendimentoAntigo || '';
		this.suptec = suptec;
		this.protec = protec;
		this.ordprev = ordprev;
		this.cliente = cliente;
		this.tipoAtendimento = tipoAtendimento;
		this.cidade = cidade || '';;
		this.estado = estado || '';
		this.categoria = categoria || '';
		this.categoriaDescrita = categoriaDescrita || '';
		this.descricaoSituacao = descricaoSituacao || '';
		this.nomeTecnico = nomeTecnico || '';
		this.codigoTecnico = codigoTecnico;
		this.produto = produto || '';
		this.fkIdProduto = fkIdProduto;
		this.modulo = modulo || '';
		this.usuarioLogado = usuarioLogado;
		this.responsavel = responsavel || '';
		this.numberegraComTrac = numberegraComTrac || '';
		this.atualizaProtec = atualizaProtec || '';
		this.atualizaTicketHistorico = atualizaTicketHistorico || '';
		this.atualizaCategoriaHistorico = atualizaCategoriaHistorico || '';
		this.ultimoHistorico = ultimoHistorico || '';
		this.ticket = ticket;
		this.descricaoOS = descricaoOS || '';
		this.data = data || '';
		this.dataUltimaModificacao = dataUltimaModificacao || '';
		this.dataSituacao = dataSituacao || '';
		this.hora = hora || '';
		this.fkIdOrdemServicoChecklist = fkIdOrdemServicoChecklist;
		this.ordemServicoChecklist = ordemServicoChecklist;
		this.retorno = retorno || '';
		this.continuacao = continuacao || '';
		this.ultimoAtendimento = ultimoAtendimento || '';
		this.dataUltimoAtendimento = dataUltimoAtendimento || '';
		this.dataAberturaOs = dataAberturaOs || '';
		this.dataFechamentoOs = dataFechamentoOs || '';
		this.primeiroProtec = primeiroProtec;
		this.ultimoProtec = ultimoProtec;
		this.fkIdTicketHistoricoAbertura = fkIdTicketHistoricoAbertura;
		this.fkIdPrimeiroTicketHistorico = fkIdPrimeiroTicketHistorico;
		this.fkIdUltimoTicketHistorico = fkIdUltimoTicketHistorico;
		this.dataPreenchimento = dataPreenchimento || '';
		this.osRetornoCliente = osRetornoCliente || [];
		this.sla = sla || '';
		this.slaPrazo = slaPrazo || '';
		this.fkIdOrdemServicoSG = fkIdOrdemServicoSG;
		this.parceiro = parceiro || '';
		this.contatoParceiro = contatoParceiro;
		this.classificacao = classificacao || '';
		this.pontos = pontos;
		this.pastaSGPSWeb = pastaSGPSWeb || '';
		this.qtdeConsulta = qtdeConsulta || '';
		this.qtdeDependente = qtdeDependente || '';
		this.check = check;
		this.reabrirOsQueGerouRetorno = reabrirOsQueGerouRetorno || '';
		this.reabrirOs = reabrirOs || false;
		this.impresaoCheck = impresaoCheck || false;
		this.abrirOSParaSG = abrirOSParaSG || false;
		this.idVinculo = idVinculo;
		this.vinculoOS = vinculoOS || '';
		this.tecnicoAgendamentoNotificacao = tecnicoAgendamentoNotificacao || '';
		this.prazoOS = prazoOS || '';
		this.prazoAtrasado = prazoAtrasado || false;
		this.versaoTicketDesatualizado = versaoTicketDesatualizado || false;
		this.testado = testado || '';
		this.departamento = departamento || '';
		this.salvoAutomatico = salvoAutomatico;
		this.tipoPlanejadoTeste = tipoPlanejadoTeste;
		this.pesoPanejamentoTesteValue = pesoPanejamentoTesteValue || '';
		this.versao = versao;
  }

  static getInstance(): OrdemServico{
    let ordemServico = Object.assign(new OrdemServico());
    return ordemServico;
  }

}
