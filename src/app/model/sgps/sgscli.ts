import {ProdutoSG} from './produtosg';

export class Sgscli {

  _explicitType: string = 'sgps.Sgscli';

  	empresa: number = 0;
	nomeempr: string = "";
	parceiro2: number = NaN;
	cgc: string = "";
	codrede: number = NaN;
	tipo: string = "";
	sr_recno: number = 0;
	liberacao: string = "";
	liberacao2: string = "";
	produtos: Array<string>;
	datasenha: string;
	diassenha: number = NaN;
	libersped: string;
	dtatualiza: string;
	datamudain: string;
	nomeresp: string;
	nacionalid: string;
	rg: string;
	datainstal: string;
	tipoTefDescricao: string;
	srvcentr: string;
	prodsg: ProdutoSG = Object.assign(new ProdutoSG());
	tipatend: number = NaN;

  constructor(empresa?: number,
              nomeempr?: string,
              parceiro2?: number,
              cgc?: string,
              codrede?: number,
              tipo?: string,
              sr_recno?: number,
              liberacao?: string,
              liberacao2?: string,
              produtos?: Array<string>,
              datasenha?: string,
              diassenha?: number,
              libersped?: string,
              dtatualiza?: string,
              datamudain?: string,
              nomeresp?: string,
              nacionalid?: string,
              rg?: string,
              datainstal?: string,
              tipoTefDescricao?: string,
              srvcentr?: string,
              prodsg?: ProdutoSG,
              tipatend?: number) {
		this.empresa = empresa || 0;
		this.nomeempr = nomeempr || '';
		this.parceiro2 = parceiro2 || 0;
		this.cgc = cgc || '';
		this.codrede = codrede || 0;
		this.tipo = tipo || '';
		this.sr_recno = sr_recno || 0;
		this.liberacao = liberacao || '';
		this.liberacao2 = liberacao2 || '';
		this.produtos = produtos || [];
		this.datasenha = datasenha || '';
		this.diassenha = diassenha || 0;
		this.libersped = libersped || '';
		this.dtatualiza = dtatualiza || '';
		this.datamudain = datamudain || '';
		this.nomeresp = nomeresp || '';
		this.nacionalid = nacionalid || '';
		this.rg = rg || '';
		this.datainstal = datainstal || '';
		this.tipoTefDescricao = tipoTefDescricao || '';
		this.srvcentr = srvcentr || '';
		this.prodsg = prodsg || new ProdutoSG();
		this.tipatend = tipatend || 0;
	}

}
