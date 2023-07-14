export class ConsumoIndevidoDfeModelo{
  _explicitType: string = 'web.ConsumoIndevidoDFEModelo';

  id: number;
  descricao: string;

  constructor(id?:number, descricao?: string) {
    this.id = id || 0;
    this.descricao = descricao || '';
  }
}
