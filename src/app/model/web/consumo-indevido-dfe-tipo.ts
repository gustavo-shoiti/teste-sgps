export class ConsumoIndevidoDfeTipo {
  _explicitType: string = 'web.ConsumoIndevidoDFETipo';

  id: number;
  descricao: string;

  constructor(id?:number, descricao?: string) {
    this.id = id || 0;
    this.descricao = descricao || '';
  }
}
