import {Usuario} from './usuario';

export class NotaTecnicaUltAlteracao {

  _explicitType: string = 'web.NotaTecnicaUltAlteracao';

  id: number;
  dataHorario: string;
  usuario: Usuario;

  constructor(id?: number,
              dataHorario?: string,
              usuario?: Usuario) {
    this.id = id || 0;
    this.dataHorario = dataHorario || '';
    this.usuario = usuario || new Usuario;
  }
}
