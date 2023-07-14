export class UsuarioHistoricoTicket {

  	_explicitType: string = 'trac.UsuarioHistoricoTicket';

  	id: number;
	fkIdUsuario: number;
	fkIdCodord: number;

	constructor(id?: number,
				fkIdUsuario?: number,
				fkIdCodord?: number) {
    	this.id = id || 0;
		this.fkIdUsuario = fkIdUsuario || 0;
		this.fkIdCodord = fkIdCodord || 0;
	}

}
