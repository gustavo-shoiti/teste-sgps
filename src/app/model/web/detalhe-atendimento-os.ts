export class DetalheAtendimentoOS {

  _explicitType: string = 'web.DetalheAtendimentoOS';
  
  static STATUS_DIGITANDO: String = "Digitando";
	static STATUS_SALVANDO: String = "Salvando";
	static STATUS_SALVO: String = "Salvo";

  id: number;
  fkIdOrdemServico: number;
  descricao: String;
  dataHorarioAlteracao: String;
  login: String;

  constructor(id?: number,
    fkIdOrdemServico?: number,
    descricao?: String,
    dataHorarioAlteracao?: String,
    login?: String) 
    {
    this.id = id || 0;
    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.descricao = descricao || '';
    this.dataHorarioAlteracao = dataHorarioAlteracao || '';
    this.login = login || '';
  }

}
