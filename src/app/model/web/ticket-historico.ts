export class TicketHistorico {

	_explicitType: string = 'web.TicketHistorico';

  	id: number;
	fkIdCodord: number;
	dataInicio: string;
	dataFim: string;
	tipoAtendimento: string;
	tipoAtendimentoAntigo: string;
	fkIdUsuario: number;
	fkIdVendedor: number;
	fkIdVendedorAntigo: number;
	solicitaLigacao: boolean;

	horaInicio: string;
	horaFim: string;

	cliente: string;
	total: string;

	nomeTecnico: string;
	fkIdCliente: number;
	codSgsCli: number;
	primeiraDataInicial: string;
	dataInicial: string;
	horaAtualServidor: string;
	nomeUsuario: string;
	descricaoOS: string;
	contatoParceiro: string;
	dataRetornoProgramado: string;
	horaRetornoProgramado: string;
	observacao: string;

	constructor(id: number = 0 ,
				      fkIdCodord: number = 0,
				      dataInicio?: string,
				      dataFim?: string,
				      tipoAtendimento?: string,
				      tipoAtendimentoAntigo?: string,
				      fkIdUsuario: number = 0,
				      fkIdVendedor: number = 0,
				      fkIdVendedorAntigo: number = 0,
				      solicitaLigacao: boolean = false,
				      horaInicio?: string,
				      horaFim?: string,
				      cliente?: string,
				      total?: string,
				      nomeTecnico?: string,
				      fkIdCliente: number = 0,
				      codSgsCli: number = 0,
				      primeiraDataInicial?: string,
				      dataInicial?: string,
				      horaAtualServidor?: string,
				      nomeUsuario?: string,
				      descricaoOS?: string,
				      contatoParceiro?: string,
				      dataRetornoProgramado?: string,
				      horaRetornoProgramado: string = "__:__:00",
				      observacao?: string
		) {
		this.id = id;
		this.fkIdCodord = fkIdCodord;
		this.dataInicio = dataInicio || '';
		this.dataFim = dataFim || '';
		this.tipoAtendimento = tipoAtendimento || '';
		this.tipoAtendimentoAntigo = tipoAtendimentoAntigo || '';
		this.fkIdUsuario = fkIdUsuario;
		this.fkIdVendedor = fkIdVendedor;
		this.fkIdVendedorAntigo = fkIdVendedorAntigo;
		this.solicitaLigacao = solicitaLigacao;
		this.horaInicio = horaInicio || '';
		this.horaFim = horaFim || '';
		this.cliente = cliente || '';
		this.total = total || '';
		this.nomeTecnico = nomeTecnico || '';
		this.fkIdCliente = fkIdCliente;
		this.codSgsCli = codSgsCli;
		this.primeiraDataInicial = primeiraDataInicial || '';
		this.dataInicial = dataInicial || '';
		this.horaAtualServidor = horaAtualServidor || '';
		this.nomeUsuario = nomeUsuario || '';
		this.descricaoOS = descricaoOS || '';
		this.contatoParceiro = contatoParceiro || '';
		this.dataRetornoProgramado = dataRetornoProgramado || '';
		this.horaRetornoProgramado = horaRetornoProgramado;
		this.observacao = observacao || '';

	}


}
