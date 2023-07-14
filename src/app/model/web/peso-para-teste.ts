export class PesoTesteOS {

	_explicitType: string = 'web.PesoTesteOS';

	id: number;
	tipo: string;
	peso: number;
	descricao: string;

	constructor(id?: number,
				      tipo?: string,
				      peso?: number,
				      descricao?: string) {
	  this.id = id || 0;
		this.tipo = tipo || '';
		this.peso = peso || 0;
		this.descricao = descricao || '';
	}

  public pesoTesteOs() {
    this.id = 0;
  }

}
