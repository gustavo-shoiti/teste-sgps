import { Anexo } from './anexo';
import { Arquivo } from './arquivo';

export class OrdemServicoAnexo {

	_explicitType: string = 'web.OrdemServicoAnexo';

	id: number;
	fkIdWebOrdemServico: string;
	data: string;
	nome: string;
	tipo: string;
	tipoAnexo: string;

	arquivo: Arquivo;

	constructor(id?: number,
		fkIdWebOrdemServico?: string,
		data?: string,
		nome?: string,
		tipo?: string,
		tipoAnexo?: string,
		arquivo?: Arquivo) {
		this.id = id || 0;
		this.fkIdWebOrdemServico = fkIdWebOrdemServico || '';
		this.data = data || '';
		this.nome = nome || '';
		this.tipo = tipo || '';
		this.tipoAnexo = tipoAnexo || '';
		this.arquivo = arquivo || new Arquivo();
	}

	static getInstance(): OrdemServicoAnexo {
		let ordemServicoAnexo = new OrdemServicoAnexo();
		return ordemServicoAnexo;
	}

}
