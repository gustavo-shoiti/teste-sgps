import {Arquivo} from './arquivo';

export class Anexo {

  _explicitType: string = 'web.EntidadeAnexo';
  private idGenerico: number;
  private fkIdGenerico: string;
  private dataGenerico: string;
  private nomeGenerico: string;
  private tipoGenerico: string;
  private arquivoGenerico: Arquivo;
  private tipoAnexoGenerico: string;

	constructor(idGenerico?: number,
				fkIdGenerico?: string,
				dataGenerico?: string,
				nomeGenerico?: string,
				tipoGenerico?: string,
				arquivoGenerico?: Arquivo,
				tipoAnexoGenerico?: string) {
		this.idGenerico = idGenerico || 0;
		this.fkIdGenerico = fkIdGenerico || '';
		this.dataGenerico = dataGenerico || '';
		this.nomeGenerico = nomeGenerico || '';
		this.tipoGenerico = tipoGenerico || '';
		this.arquivoGenerico = arquivoGenerico || new Arquivo();
		this.tipoAnexoGenerico = tipoAnexoGenerico || '';
	}

}
