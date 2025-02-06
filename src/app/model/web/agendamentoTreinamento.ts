export class AgendamentoTreinamento {

  _explicitType: string = 'web.AgendamentoTreinamento';

  papel: String;
  nome: String;
  atividade: String;
  data: String;
  horaInicio: String;
  horaFim: String;
  mensagemConflito: String;
  status: String;

  constructor(papel?: String,
    nome?: String,
    atividade?: String,
    data?: String,
    horaInicio?: String,
    horaFim?: String,
    mensagemConflito?: String,
    status?: String) {

    this.papel = papel || '';
    this.nome = nome || '';
    this.atividade = atividade || '';
    this.data = data || '';
    this.horaInicio = horaInicio || '';
    this.horaFim = horaFim || '';
    this.mensagemConflito = mensagemConflito || '';
    this.status = status || '';
  }

  static getInstance(): AgendamentoTreinamento {
    let agendamentoTreinamento = new AgendamentoTreinamento();

    return agendamentoTreinamento;
  }
}
