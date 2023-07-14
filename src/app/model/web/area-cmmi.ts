export class AreaCmmi {

  _explicitType: string = 'web.AreaCmmi';

  id: number;
  sigla: string;
  nome: string;
  nivel: number;

  constructor(id?: number,
              sigla?: string,
              nome?: string,
              nivel?: number) {
    this.id = id || 0;
    this.sigla = sigla || '';
    this.nome = nome || '';
    this.nivel = nivel || 0;
  }
}
