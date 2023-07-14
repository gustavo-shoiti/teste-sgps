export class NotaTecnicaTitulo {

  _explicitType: string = 'web.NotaTecnicaTitulo';

  id: number;
  descricao: string;

  constructor(id?: number,
              descricao?: string) {
    this.id = id || 0;
    this.descricao = descricao || '';
  }
}
