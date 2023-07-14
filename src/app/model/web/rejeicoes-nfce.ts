export class RejeicoesNFCE {

  _explicitType: string = "web.RejeicoesNFCE";

  public id: number;
	public codigo: number;
  public dataInicial: string;

	constructor(id?: number,
              codigo?: number,
              dataInicial?: string) {
		this.id = id || 0;
		this.codigo = codigo || 0;
		this.dataInicial = dataInicial || '';
	}

}
