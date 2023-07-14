import { Anexo } from './anexo';
import {Arquivo} from './arquivo';

export class PesquisaChecklistValidacaoVendaAnexo{

  _explicitType: string = 'web.PesquisaChecklistValidacaoVendaAnexo';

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

  static getInstance(): PesquisaChecklistValidacaoVendaAnexo{
    let ordemServicoAnexo = new PesquisaChecklistValidacaoVendaAnexo();

    return ordemServicoAnexo;
  }

}
