export class DetalheAtendimentoOS {

  _explicitType: string = 'web.DetalheAtendimentoOS';

  static STATUS_DIGITANDO: string = "Digitando";
	static STATUS_SALVANDO: string = "Salvando";
	static STATUS_SALVO: string = "Salvo";

  id: number;
  fkIdOrdemServico: number;
  descricao: string;
  dataHorarioAlteracao: string;
  login: string;

  constructor(id?: number,
    fkIdOrdemServico?: number,
    descricao?: string,
    dataHorarioAlteracao?: string,
    login?: string)
    {
    this.id = id || 0;
    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.descricao = descricao || '';
    this.dataHorarioAlteracao = dataHorarioAlteracao || '';
    this.login = login || '';
  }

}
