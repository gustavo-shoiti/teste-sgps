export class NotaTecnicaDescricao {

  _explicitType: string = 'web.NotaTecnicaDescricao';

  id: number;
  descricao: string;

  constructor(id?: number,
              descricao?: string) {
    this.id = id || 0;
    this.descricao = descricao || '';
  }

}
