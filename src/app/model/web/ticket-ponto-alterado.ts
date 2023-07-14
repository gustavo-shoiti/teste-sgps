export class TicketPontoAlterado {

	_explicitType: string = 'web.TicketPontoAlterado';
  
	id: number;
	fkIdUsuario: number;
	fkIdCodord: number;
	data: string;
	pontoAnterior: number;
	pontoAtual: number;
	motivo: string;
	/*atributo da tabela webUsuario*/
	nomeTecnico: string


	constructor(id?: number,
				      fkIdUsuario?: number,
				      fkIdCodord?: number,
				      data?: string,
				      pontoAnterior?: number,
				      pontoAtual?: number,
				      motivo?: string,
					  nomeTecnico?: string) {
		this.id = id || 0;
		this.fkIdUsuario = fkIdUsuario || 0;
		this.fkIdCodord = fkIdCodord || 0;
		this.data = data || '';
		this.pontoAnterior = pontoAnterior || 0;
		this.pontoAtual = pontoAtual || 0;
		this.motivo = motivo || '';
		this.nomeTecnico = nomeTecnico || '';
	}
	
}