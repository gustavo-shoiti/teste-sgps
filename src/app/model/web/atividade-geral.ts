import {AreaCmmi} from './area-cmmi';

export class AtividadeGeral {

  _explicitType: string = 'web.AtividadeGeral';

  static EXTERNO = 'E';
  static INTERNO = 'I';
  static AUSENTE = 'A';

  id: number;
  fkIdWebAreaCmmi: number;
  tipoAgendamento: string;
  nome: string;
  sigla: string;
  notificacaoTransfAbertura: string;
  dataInativacao: string;
  consideraProdutividade: string;
  ticketObrigatorio: string;
  descricaoObrigatorio: string;
  fkIdWebDepartamento: number;
  ativa: string;
  areaCmmi: AreaCmmi;
  fkIdWebAgrupamentoAgendamento: number;
  nomeDepartamento: string;

  // Atividade Geral
  atividadeGeral: AtividadeGeral;
  fkIdWebAtividadeGeral: Number;
  nomeAtividadeGeral: String;

  constructor(id?: number,
              fkIdWebAreaCmmi?: number,
              tipoAgendamento?: string,
              nome?: string,
              sigla?: string,
              notificacaoTransfAbertura?: string,
              dataInativacao?: string,
              consideraProdutividade?: string,
              ticketObrigatorio?: string,
              descricaoObrigatorio?: string,
              fkIdWebDepartamento?: number,
              ativa?: string,
              areaCmmi?: AreaCmmi,
              fkIdWebAgrupamentoAgendamento?: number,
              nomeDepartamento?: string,
              atividadeGeral?: AtividadeGeral,
              fkIdWebAtividadeGeral?: Number,
              nomeAtividadeGeral?: String
              ) {
    this.id = id || 0;
    this.fkIdWebAreaCmmi = fkIdWebAreaCmmi || 0;
    this.tipoAgendamento = tipoAgendamento || '';
    this.nome = nome || '';
    this.sigla = sigla || '';
    this.notificacaoTransfAbertura = notificacaoTransfAbertura || '';
    this.dataInativacao = dataInativacao || '';
    this.consideraProdutividade = consideraProdutividade || '';
    this.ticketObrigatorio = ticketObrigatorio || '';
    this.descricaoObrigatorio = descricaoObrigatorio || '';
    this.fkIdWebDepartamento = fkIdWebDepartamento || 0;
    this.ativa = ativa || '';
    this.areaCmmi = areaCmmi!;
    this.fkIdWebAgrupamentoAgendamento = fkIdWebAgrupamentoAgendamento || 0;
    this.nomeDepartamento = nomeDepartamento || '';
    this.atividadeGeral = atividadeGeral!;
    this.fkIdWebAtividadeGeral = fkIdWebAtividadeGeral || 0;
    this.nomeAtividadeGeral = nomeAtividadeGeral || '';
  }
}
