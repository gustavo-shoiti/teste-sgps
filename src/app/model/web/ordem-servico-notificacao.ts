import { Usuario } from './usuario';
export class OrdemServicoNotificacao {

	_explicitType: string = 'web.OrdemServicoNotificacao';
	id: number;
	fkIdOrdemServico: number;
	fkIdUsuario: number;
	usuario: Usuario;
	fav: string;

	constructor(id: number = 0,
				      fkIdOrdemServico?: number,
				      fkIdUsuario?: number,
				      usuario?: Usuario,
				      fav: string = "0") {
		this.id = id;
		this.fkIdOrdemServico = fkIdOrdemServico || 0;
		this.fkIdUsuario = fkIdUsuario || 0;
		this.usuario = usuario || new Usuario;
		this.fav = fav;
	}


}
