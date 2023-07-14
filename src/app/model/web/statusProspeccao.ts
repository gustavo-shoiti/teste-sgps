export class StatusProspeccao {

  _explicitType: string = 'web.StatusProspeccao';

  id: number;
  nome: String;
  solicitaAgendamento: String;
  solicitaMotivo: String;
  email: String;
  probabilidadeFechamento: Number;

  constructor(id?: number,
              nome?: String,
              solicitaAgendamento?: String,
              solicitaMotivo?: String,
              email?: String,
              probabilidadeFechamento?: Number,
              ) {
    this.id = id || 0;
    this.nome = nome || '';
    this.solicitaAgendamento = solicitaAgendamento || '';
    this.solicitaMotivo = solicitaMotivo || '';
    this.email = email || '';
    this.probabilidadeFechamento = probabilidadeFechamento || 0;
  }
}
