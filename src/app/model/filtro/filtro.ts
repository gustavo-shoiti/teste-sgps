export class Filtro {

  _explicitType: string = 'filtro.Filtro';

  campo: string;
  valor: string;

  constructor(campo?: string,
              valor?: string) {
    this.campo = campo || '';
    this.valor = valor || '';
  }
}

