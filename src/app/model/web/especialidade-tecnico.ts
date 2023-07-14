export class EspecialidadeTecnico {
  _explicitType: string = 'web.EspecialidadeTecnico';

  id: number;
  descricao: string;

  constructor (id: number, descricao: string) {
    this.id = id;
    this.descricao = descricao;
  }

}
