import { Usuario } from 'src/app/model/web/usuario';
export class RejeicoesNFCEUltAlteracao {

  _explicitType: string = 'web.RejeicoesNFCEUltAlteracao';

  public id: number;
	public dataHorario: string;
  public usuario: Usuario = Object.assign(new Usuario());

	constructor(id?: number,
              dataHorario?: string,
              usuario?:Usuario) {
		this.id = 0;
		this.dataHorario = dataHorario || '';
		this.usuario = usuario || new Usuario();
  }

}
