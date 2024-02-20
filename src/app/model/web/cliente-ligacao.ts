export class ClienteLigacao {

	_explicitType: string = 'web.ClienteLigacao';

	id?: number;
	telefone?: string;
	nomeFantasia?: string;
	cpfCnpj?: string;
	lido?: string;
	corLinha?: boolean;

	constructor(id?: number,
		telefone?: string,
		nomeFantasia?: string,
		cpfCnpj?: string,
		lido?: string,
		corLinha?: boolean,
	) {
	this.id = id,
	this.telefone = telefone,
	this.nomeFantasia = nomeFantasia,
	this.cpfCnpj = cpfCnpj,
	this.lido = lido,
	this.corLinha = corLinha
	}
}
