export class ControleVisitaRespostas {

  _explicitType: string = 'web.ControleVisitaRespostas';

  id: number;
	fkIdPergunta: number;
	fkIdWebUsuario: number;
	fkIdControleVisita: number;
	resposta1: String;
	resposta2: String;
	resposta3: String;
	dataAlteracao: String;

  ordem: number;

  constructor(id?: number,
              fkIdPergunta?: number,
              fkIdWebUsuario?: number,
              fkIdControleVisita?: number,
              resposta1?: String,
              resposta2?: String,
              resposta3?: String,
              dataAlteracao?: String,
              ordem?: number) {

    this.id = id || 0;
    this.fkIdPergunta = fkIdPergunta || 0;
    this.fkIdWebUsuario = fkIdWebUsuario || 0;
    this.fkIdControleVisita = fkIdControleVisita || 0;
    this.resposta1 = resposta1 || '';
    this.resposta2 = resposta2 || '';
    this.resposta3 = resposta3 || '';
    this.dataAlteracao = dataAlteracao || '';
    this.ordem = ordem || 0;

  }

}
