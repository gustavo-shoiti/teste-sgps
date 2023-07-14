export class Estado {

  _explicitType: string = 'web.Estado';

  codigo: number;
	nome: String;
	sigla: String;

  constructor(codigo?: number,
              nome?: String,
              sigla?: String,
              ) {
    this.codigo = codigo || 0;
    this.nome = nome || '';
    this.sigla = sigla || '';
  }
}
