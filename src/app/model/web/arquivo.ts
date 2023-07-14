export class Arquivo {

	_explicitType: string = 'web.Arquivo';

	diretorio: string;
	nome: string;
	arquivo: string;
	nomePasta: string;

	constructor(diretorio?: string,
				      nome?: string,
				      arquivo?: string,
				      nomePasta?: string) {
	  this.diretorio = diretorio || '';
		this.nome = nome || '';
		this.arquivo = arquivo || '';
		this.nomePasta = nomePasta || '';
	}

}
