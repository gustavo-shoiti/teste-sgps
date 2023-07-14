export class Estacao {

  _explicitType: string = 'web.Estacao';
  id: number;
  estacao: number;
  ramal: number;
  semRamal: string;

  constructor(id?: number,
              estacao?: number,
              ramal?: number,
              semRamal?: string) {
    this.id = id || 0;
    this.estacao = estacao || 0;
    this.ramal = ramal || 0;
    this.semRamal = semRamal || '';
  }
}
