
export class CestNcm {

  _explicitType: string = 'web.CestNcm';

  id: number;
  codigo: String;
  descricao: String;
  vigenciaInicial: String;
  vigenciaFinal: String;
  codVinculados: Array<any>;

  constructor(id?: number,
              codigo?: String,
              descricao?: String,
              vigenciaInicial?: String,
              vigenciaFinal?: String,
              codVinculados?: Array<any>) {

    this.id = id || 0;
    this.codigo = codigo || '';
    this.descricao = descricao || '';
    this.vigenciaInicial = vigenciaInicial || '';
    this.vigenciaFinal = vigenciaFinal || '';
    this.codVinculados = codVinculados || [];

  }

}
