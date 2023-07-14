export class ProdSG {

  _explicitType: string = 'sgps.ProdSG';

  	empresa: number = NaN;
	cnpj: string;
	produto: number = 0;
	submodulo: number = 0;
	qtdpdv: number = 0;
	qtdestac: number = 0;
	usabcosg: string;
	host: string;
	porta: string;
	banco: string;
	usuario: string;
	senha: string;
  	sr_recno: number = NaN;

	constructor(empresa?: number,
              cnpj?: string,
              produto?: number,
              submodulo?: number,
              qtdpdv?: number,
              qtdestac?: number,
              usabcosg?: string,
              host?: string,
              porta?: string,
              banco?: string,
              usuario?: string,
              senha?: string,
              sr_recno?: number) {
		this.empresa = empresa || 0;
		this.cnpj = cnpj || '';
		this.produto = produto || 0;
		this.submodulo = submodulo || 0;
		this.qtdpdv = qtdpdv || 0;
		this.qtdestac = qtdestac || 0;
		this.usabcosg = usabcosg || '';
		this.host = host || '';
		this.porta = porta || '';
		this.banco = banco || '';
		this.usuario = usuario || '';
		this.senha = senha || '';
		this.sr_recno = sr_recno || 0;
	}

}
