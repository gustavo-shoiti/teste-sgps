import {Cadcli} from './cadcli';
import {ProdSG} from './prodsg';
import {Sgscli} from './sgscli';

export class Cliente {

  _explicitType: string = 'sgps.Cliente';

  situacao: string;
  nomeResponsavel: string;
  nomeResponsavel2: string;
  nomeVendedor: string;
  desctipo: string;
	descparceiro2: string;
  dataSituacaoCliente: string;
  cidade: string;
  estado: string;
  valor: number;
  parceiro: string;
  parceiro2: string;
  diasPesquisa: string;
  rota: string;
  classificacao: string;
  mensalidade: number;
  qtdeEmpresa: number;
  check: boolean;
  checkEmail: boolean;
  rsClientes: number;
  qtdeCliente: number;
  tipoEstabelecimento: string;

  cadcli: Cadcli;
  sgscli: Sgscli;

  sercli: Array<any>;

  coluna1: number;
  coluna2: number;
  coluna3: string;
  coluna4: string;
  coluna5: string;
  coluna6: string;
  coluna7: Array<any>;
  coluna8: string;
  coluna9: number;
  coluna10: number;
  coluna11: string;
  coluna12: string;
  coluna13: string;
  coluna14: string;

  prodsg: ProdSG;


	constructor(situacao?: string,
              nomeResponsavel?: string,
              nomeResponsavel2?: string,
              nomeVendedor?: string,
              desctipo?: string,
              descparceiro2?: string,
              dataSituacaoCliente?: string,
              cidade?: string,
              estado?: string,
              valor: number = 0,
              parceiro?: string,
              parceiro2?: string,
              diasPesquisa?: string,
              rota?: string,
              classificacao?: string,
              mensalidade: number = 0,
              qtdeEmpresa: number = 0,
              check: boolean = true,
              checkEmail: boolean = false,
              rsClientes: number = 0,
              qtdeCliente: number = 0,
              tipoEstabelecimento?: string,
              cadcli: Cadcli = Object.assign(new Cadcli()),
              sgscli: Sgscli = Object.assign(new Sgscli()),
              sercli?: Array<any>,
              coluna1: number = 0,
              coluna2: number = 0,
              coluna3?: string,
              coluna4?: string,
              coluna5?: string,
              coluna6?: string,
              coluna7?: Array<any>,
              coluna8?: string,
              coluna9: number = 0,
              coluna10: number = 0,
              coluna11?: string,
              coluna12?: string,
              coluna13?: string,
              coluna14?: string,
              prodsg: ProdSG = Object.assign(new ProdSG())
    ) {
		this.situacao = situacao || '';
		this.nomeResponsavel = nomeResponsavel || '';
		this.nomeResponsavel2 = nomeResponsavel2 || '';
		this.nomeVendedor = nomeVendedor || '';
		this.desctipo = desctipo || '';
		this.descparceiro2 = descparceiro2 || '';
		this.dataSituacaoCliente = dataSituacaoCliente || '';
		this.cidade = cidade || '';
		this.estado = estado || '';
		this.valor = valor;
		this.parceiro = parceiro || '';
		this.parceiro2 = parceiro2 || '';
		this.diasPesquisa = diasPesquisa || '';
		this.rota = rota || '';
		this.classificacao = classificacao || '';
		this.mensalidade = mensalidade;
		this.qtdeEmpresa = qtdeEmpresa;
		this.check = check;
		this.checkEmail = checkEmail;
		this.rsClientes = rsClientes;
		this.qtdeCliente = qtdeCliente;
		this.tipoEstabelecimento = tipoEstabelecimento || '';
		this.cadcli = cadcli;
		this.sgscli = sgscli;
		this.sercli = sercli || [];
		this.coluna1 = coluna1;
		this.coluna2 = coluna2;
		this.coluna3 = coluna3 || '';
		this.coluna4 = coluna4 || '';
		this.coluna5 = coluna5 || '';
		this.coluna6 = coluna6 || '';
		this.coluna7 = coluna7 || [];
		this.coluna8 = coluna8 || '';
		this.coluna9 = coluna9;
		this.coluna10 = coluna10;
		this.coluna11 = coluna11 || '';
		this.coluna12 = coluna12 || '';
		this.coluna13 = coluna13 || '';
		this.coluna14 = coluna14 || '';
		this.prodsg = prodsg;
	}

}
