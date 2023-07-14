export class Cidade {

  _explicitType: string = 'web.Cidade';

  codigo: number;
	nome: String;
	uf: String;

  constructor(codigo?: number,
              nome?: String,
              uf?: String,
              ) {
    this.codigo = codigo || 0;
    this.nome = nome || '';
    this.uf = uf || '';
  }
}
