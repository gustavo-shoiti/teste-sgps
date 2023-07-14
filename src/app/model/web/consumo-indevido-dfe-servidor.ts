export class ConsumoIndevidoDfeServidor {
  _explicitType: string = 'web.ConsumoIndevidoDFEServidor';

  id: number;
  descricao: string;

  constructor(id?:number, descricao?: string) {
    this.id = id || 0;
    this.descricao = descricao || '';
  }
}
