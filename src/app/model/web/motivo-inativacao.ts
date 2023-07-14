export class MotivoInativacao {

  _explicitType: string = 'web.MotivoInativacao';

  id: number;
  motivo: string;

  constructor(id?: number,
    motivo?: string,
  ) {
    this.id = id || 0;
    this.motivo = motivo || 'sa';
  }

}
