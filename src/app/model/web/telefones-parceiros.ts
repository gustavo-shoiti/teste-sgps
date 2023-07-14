export class TelefonesParceiros {

    _explicitType: string = 'web.TelefonesParceiros';
    id: number;
	fkIdParceiro: number;
	tecnico: string;
	telefone1: string;
	telefone2: string;
	email1: string;
	email2: string;
	codCidade: number;
	uf: string;
	nomeCidade: string;
	nomeParceiro: string;

    constructor(id?: number,
				fkIdParceiro?: number,
				tecnico?: string,
				telefone1?: string,
				telefone2?: string,
				email1?: string,
				email2?: string,
				codCidade?: number,
				uf?: string,
				nomeCidade?: string,
				nomeParceiro?: string){
      	this.id = id || 0;
		this.fkIdParceiro = fkIdParceiro || 0;
		this.tecnico = tecnico || '';
		this.telefone1 = telefone1 || '';
		this.telefone2 = telefone2 || '';
		this.email1 = email1 || '';
		this.email2 = email2 || '';
		this.codCidade = codCidade || 0;
		this.uf = uf || '';
		this.nomeCidade = nomeCidade || '';
		this.nomeParceiro = nomeParceiro || '';
    }
  }
  