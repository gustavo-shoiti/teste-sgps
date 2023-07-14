export class TipoPrazoPrevisao {

	_explicitType: string = 'web.TipoPrazoPrevisao';

	id: number;
	nome: string;
	descricao: string;

	constructor(id?: number,
				nome?: string,
				descricao?: string) {
		this.id = id || 0;
		this.nome = nome || '';
		this.descricao = descricao || '';
	}

}
