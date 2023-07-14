export class Impressora {

  _explicitType: string = 'web.Impressora';

  id: number;
  nome: string;
  caminho: string;
  selected: boolean;

  constructor(id?: number,
              nome?: string,
              caminho?: string,
              selected?: boolean) {
    this.id = id || 0;
    this.nome = nome || ''; 
    this.caminho = caminho || '';
    this.selected = selected || false;
  }
}
