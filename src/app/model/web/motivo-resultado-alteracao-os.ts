export class MotivoResultadoAlteracaoOS {

	_explicitType: string = 'web.MotivoResultadoAlteracaoOS';

	id: number;
	fkIdOrdemServico: number;
	motivo: string;
	resultado: string;

	constructor(id: number = 0,
				      fkIdOrdemServico?: number,
				      motivo?: string,
				      resultado?: string) {
		this.id = id || 0;
		this.fkIdOrdemServico = fkIdOrdemServico || 0;
		this.motivo = motivo || '';
		this.resultado = resultado || '';
	}

}
