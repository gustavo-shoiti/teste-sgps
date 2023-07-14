export class NotificacaoGlobo {

_explicitType: string = 'web.NotificacaoGlobo';

 id: number;
 fkIdTecnicoOrigem: number;
 fkIdTecnicoDestino: number;
 fkIdOrdemServico: number;
 status: number;
 nome: String;

 constructor( id?: number,
              fkIdtecnicoOrigem?: number,
              fkIdTecnicoDestino?: number,
              fkIdOrdemServico?: number,
              status?: number,
              nome?: String){
    this.id = id || 0;
    this.fkIdTecnicoOrigem = fkIdtecnicoOrigem || 0;
    this.fkIdTecnicoDestino = fkIdTecnicoDestino || 0;
    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.status = status || 0;
    this.nome = nome || '';
 }
}
