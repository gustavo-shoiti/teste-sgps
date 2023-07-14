export class Cadcli {

  _explicitType: string = 'sgps.Cadcli';

  	codcli10: number = 0;
	situacao10: number = NaN;
	tipocli10: number = NaN;
	rota10: number = NaN;
	razsoc10: string = "";
	juridfis10: string = "";
	cgccpf10: string = "";
	insccli10: string = "";
	nomefan10: string = "";
	codfil10: number = NaN;
	cepcli10: string = "";
	endcli10: string = "";
	numendcl10: string = "";
	bairro10: string = "";
	compleme10: string = "";
	cxpost10: string = "";
	codmunic10: number = NaN;
	codigoestado: number = NaN;
	nomecon10: string = "";
	emailcli10: string = "";
	fonecli10: string = "";
	celcli10: string = "";
	numfax10: string = "";
	sitpgto10: string = "";
	endtrab10: string = "";
	regfisc10: string = "";
	sr_recno: number = 0;


	constructor(codcli10?: number,
              situacao10?: number,
              tipocli10?: number,
              rota10?: number,
              razsoc10?: string,
              juridfis10?: string,
              cgccpf10?: string,
              insccli10?: string,
              nomefan10?: string,
              codfil10?: number,
              cepcli10?: string,
              endcli10?: string,
              numendcl10?: string,
              bairro10?: string,
              compleme10?: string,
              cxpost10?: string,
              codmunic10?: number,
              codigoestado?: number,
              nomecon10?: string,
              emailcli10?: string,
              fonecli10?: string,
              celcli10?: string,
              numfax10?: string,
              sitpgto10?: string,
              endtrab10?: string,
              regfisc10?: string,
              sr_recno?: number) {
		this.codcli10 = codcli10 || 0;
		this.situacao10 = situacao10 || 0;
		this.tipocli10 = tipocli10 || 0;
		this.rota10 = rota10 || 0;
		this.razsoc10 = razsoc10 || '';
		this.juridfis10 = juridfis10 || '';
		this.cgccpf10 = cgccpf10 || '';
		this.insccli10 = insccli10 || '';
		this.nomefan10 = nomefan10 || '';
		this.codfil10 = codfil10 || 0;
		this.cepcli10 = cepcli10 || '';
		this.endcli10 = endcli10 || '';
		this.numendcl10 = numendcl10 || '';
		this.bairro10 = bairro10 || '';
		this.compleme10 = compleme10 || '';
		this.cxpost10 = cxpost10 || '';
		this.codmunic10 = codmunic10 || 0;
		this.codigoestado = codigoestado || 0;
		this.nomecon10 = nomecon10 || '';
		this.emailcli10 = emailcli10 || '';
		this.fonecli10 = fonecli10 || '';
		this.celcli10 = celcli10 || '';
		this.numfax10 = numfax10 || '';
		this.sitpgto10 = sitpgto10 || '';
		this.endtrab10 = endtrab10 || '';
		this.regfisc10 = regfisc10 || '';
		this.sr_recno = sr_recno || 0;
	}

}

