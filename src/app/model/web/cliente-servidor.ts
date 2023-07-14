export class ClienteServidor {

	_explicitType: string = 'web.ClienteServidor';

	id: number = 0;
	fkIdCliente: number;
	servidorCentralizado: string;
	ipServidorInterno: string;
	ipServidorExterno: string;
	senhaRoot: string;
	usuarioServidor: string;
	senhaServidor: string;
	tipoBancoDados: string;
	urlBanco: string;
	portaBanco: number;
	usuarioBanco: string;
	senhaBanco: string;
	utilizaTef: string;
	senhaVPN: string;
	nomeAdmRede: string;
	telefone: string;
	observacao: string;
	detalheCliente: string;
	servidorCentral: string;


	constructor(id?: number,
				      fkIdCliente?: number,
				      servidorCentralizado?: string,
				      ipServidorInterno?: string,
				      ipServidorExterno?: string,
				      senhaRoot?: string,
				      usuarioServidor?: string,
				      senhaServidor?: string,
				      tipoBancoDados?: string,
				      urlBanco?: string,
				      portaBanco?: number,
				      usuarioBanco?: string,
				      senhaBanco?: string,
				      utilizaTef?: string,
				      senhaVPN?: string,
				      nomeAdmRede?: string,
				      telefone?: string,
				      observacao?: string,
				      detalheCliente?: string,
				      servidorCentral?: string) {
		this.id = id || 0;
		this.fkIdCliente = fkIdCliente || 0;
		this.servidorCentralizado = servidorCentralizado || '';
		this.ipServidorInterno = ipServidorInterno || '';
		this.ipServidorExterno = ipServidorExterno || '';
		this.senhaRoot = senhaRoot || '';
		this.usuarioServidor = usuarioServidor || '';
		this.senhaServidor = senhaServidor || '';
		this.tipoBancoDados = tipoBancoDados || '';
		this.urlBanco = urlBanco || '';
		this.portaBanco = portaBanco || 0;
		this.usuarioBanco = usuarioBanco || '';
		this.senhaBanco = senhaBanco || '';
		this.utilizaTef = utilizaTef || '';
		this.senhaVPN = senhaVPN || '';
		this.nomeAdmRede = nomeAdmRede || '';
		this.telefone = telefone || '';
		this.observacao = observacao || '';
		this.detalheCliente = detalheCliente || '';
		this.servidorCentral = servidorCentral || '';
	}


}
