import { Arquivo } from "./arquivo";

export class EntidadeAnexo {

  _explicitType: string = 'web.EntidadeAnexo';
  fkIdGenerico: String;
  nomeGenerico: String;
  tipoGenerico: String;
  tipoAnexoGenerico: String;
  arquivoGenerico: Arquivo;


  constructor(fkIdGenerico?: String,
              nomeGenerico?: String,
              tipoGenerico?: String,
              tipoAnexoGenerico?: String,
              arquivoGenerico?: Arquivo) {
    this.fkIdGenerico = fkIdGenerico || '';
    this.nomeGenerico = nomeGenerico || '';
    this.tipoGenerico = tipoGenerico || '';
    this.tipoAnexoGenerico = tipoAnexoGenerico || '';
    this.arquivoGenerico = arquivoGenerico || new Arquivo();

  }
}
