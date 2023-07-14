import { Anexo } from './anexo';
import { Arquivo } from './arquivo';
export class PesquisaFinalizacaoImplantacaoAnexo{

  _explicitType: string = 'web.PesquisaFinalizacaoImplantacaoAnexo';

  id: number;
	fkIdOrigem: string;
	data: string;
	nome: string;
	tipo: string;
	tipoAnexo: string;

  arquivo: Arquivo;

	constructor(id?: number,
    	fkIdOrigem?: string,
		data?: string,
		nome?: string,
		tipo?: string,
		tipoAnexo?: string,
		arquivo?: Arquivo) {
    this.id = id || 0;
	this.fkIdOrigem = fkIdOrigem || '';
	this.data = data || '';
	this.nome = nome || '';
	this.tipo = tipo || '';
	this.tipoAnexo = tipoAnexo || '';
    this.arquivo = arquivo || new Arquivo();
  }

  static getInstance(): PesquisaFinalizacaoImplantacaoAnexo{
    let ordemServicoAnexo = new PesquisaFinalizacaoImplantacaoAnexo();

    return ordemServicoAnexo;
  }

}
