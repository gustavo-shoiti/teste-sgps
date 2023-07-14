export class SgscliDadosAdicionais {

	_explicitType: string = 'sgps.SgscliDadosAdicionais';

	contador: string;
	telefoneContador: string;
	celularContador: string;
	emailContador: string;
	cidadeContador: string;
	contatoContador: string;
	empresa: string;
	telefoneEmpresa: string;
	celularEmpresa: string;
	emailEmpresa: string;
	cidadeEmpresa: string;
	contatoEmpresa: string;


	constructor(contador?: string,
				      telefoneContador?: string,
				      celularContador?: string,
				      emailContador?: string,
				      cidadeContador?: string,
				      contatoContador?: string,
				      empresa?: string,
				      telefoneEmpresa?: string,
				      celularEmpresa?: string,
				      emailEmpresa?: string,
				      cidadeEmpresa?: string,
				      contatoEmpresa?: string) {
		this.contador = contador || '';
		this.telefoneContador = telefoneContador || '';
		this.celularContador = celularContador || '';
		this.emailContador = emailContador || '';
		this.cidadeContador = cidadeContador || '';
		this.contatoContador = contatoContador || '';
		this.empresa = empresa || '';
		this.telefoneEmpresa = telefoneEmpresa || '';
		this.celularEmpresa = celularEmpresa || '';
		this.emailEmpresa = emailEmpresa || '';
		this.cidadeEmpresa = cidadeEmpresa || '';
		this.contatoEmpresa = contatoEmpresa || '';
	}

}
