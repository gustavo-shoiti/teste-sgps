export class OrdemServicoChecklist {

	_explicitType: string = 'web.OrdemServicoChecklist';

	id: number;
	fkIdOrdemServico: number;
	preenchimentoConforme: boolean;
	produtoConforme: boolean;
	moduloConforme: boolean;
	categoriaConforme: boolean;
	solucaoConforme: boolean;


	constructor(id: number = 0,
				      fkIdOrdemServico: number = 0,
				      preenchimentoConforme?: boolean,
				      produtoConforme?: boolean,
				      moduloConforme?: boolean,
				      categoriaConforme?: boolean,
				      solucaoConforme?: boolean) {
		this.id = id || 0;
		this.fkIdOrdemServico = fkIdOrdemServico || 0;
		this.preenchimentoConforme = preenchimentoConforme || false;
		this.produtoConforme = produtoConforme || false;
		this.moduloConforme = moduloConforme || false;
		this.categoriaConforme = categoriaConforme || false;
		this.solucaoConforme = solucaoConforme || false;
	}


}
