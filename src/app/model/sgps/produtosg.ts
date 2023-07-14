export class ProdutoSG {

  	_explicitType: string = 'sgps.ProdutoSG';

  	cnpj: string = "";
	codigoProduto: number = NaN;
	produto: string = "";
	submodulo: string = "";
	modulo: string = "";
	qtdpdv: number = NaN;
	qtdestac: number = NaN;

	constructor(cnpj?: string,
              codigoProduto?: number,
              produto?: string,
              submodulo?: string,
              modulo?: string,
              qtdpdv?: number,
              qtdestac?: number) {
		this.cnpj = cnpj || '';
		this.codigoProduto = codigoProduto || 0;
		this.produto = produto || '';
		this.submodulo = submodulo || '';
		this.modulo = modulo || '';
		this.qtdpdv = qtdpdv || 0;
		this.qtdestac = qtdestac || 0;
	}

}
