export class TreinamentoInstrutorRespostas {

  _explicitType: string = 'web.TreinamentoInstrutorRespostas';

  id: number;
  fkIdPergunta: number;
  fkIdWebUsuario: number;
  fkIdTreinamento: number;
  resposta1: string;
  resposta2: string;
  dataAlteracao: string;
  ordem: number;

  constructor(id?: number,
    fkIdPergunta?: number,
    fkIdWebUsuario?: number,
    fkIdTreinamento?: number,
    resposta1?: string,
    resposta2?: string,
    dataAlteracao?: string,
    ordem?: number) {

    this.id = id || 0;
    this.fkIdPergunta = fkIdPergunta || 0;
    this.fkIdWebUsuario = fkIdWebUsuario || 0;
    this.fkIdTreinamento = fkIdTreinamento || 0;
    this.resposta1 = resposta1 || '';
    this.resposta2 = resposta2 || '';
    this.dataAlteracao = dataAlteracao || '';
    this.ordem = ordem || 0;
  }

  static getInstance(): TreinamentoInstrutorRespostas {
    let resposta = new TreinamentoInstrutorRespostas();
    return resposta;
  }
}
