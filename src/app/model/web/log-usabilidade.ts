export class LogUsabilidade {

  _explicitType: string = 'web.LogUsabilidade';

  id: number;
  tela: string;
  dataHora: string;
  fkIdUsuario: string;
  fkIdDepartamento: string;

  constructor (
    id?: number,
    tela?: string,
    dataHora?: string,
    fkIdUsuario?: string,
    fkIdDepartamento?: string
  ) {
    this.id = id || 0;
    this.tela = tela || '';
    this.dataHora = dataHora || '';
    this.fkIdUsuario = fkIdUsuario || '';
    this.fkIdDepartamento = fkIdDepartamento || '';
  }
}
