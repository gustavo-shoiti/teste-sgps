export class UsuarioHistoricoTicket {

  _explicitType = "web.UsuarioHistoricoTicket";

  id?: number = 0;
	fkIdUsuario?: number;
	fkIdCodord?: number;

	constructor(id?: number,
				fkIdUsuario?: number,
				fkIdCodord?: number) {
    	this.id = id;
		this.fkIdUsuario = fkIdUsuario;
		this.fkIdCodord = fkIdCodord;
	}

}
