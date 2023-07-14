import { AgendamentoGeral } from './agendamento-geral';
import { TicketHistorico } from './ticket-historico';

export class MonitorOperacoes {

  idTecnico: number;
  nomeTecnico: string;
  idEspecialidadeTecnico: number;
  especialidadeTecnico: string;
  departamentoTecnico: string;
  fkIdWebAtividadeGeral: number;
  qtdeOSDia: number;
  idEstacao: number;
  ramal: number;
  ticketsHistorico: TicketHistorico[];
  agendamentosTecnico: AgendamentoGeral[];
  qtdeOSAb: number;
  peso: number;
  data: string;
  pesoSegunda: number;
  pesoTerca: number;
  pesoQuarta: number;
  pesoQuinta: number;
  pesoSexta: number;
  pesoSabado: number;
  pesoDomingo: number;
  solicitaAjuda: string;

  constructor(idTecnico: number,
              nomeTecnico: string,
              idEspeciliadadeTecnico: number,
              especialidadeTecnico: string,
              departamentoTecnico: string,
              fkIdWebAtividadeGeral: number,
              qtdeOSDia: number,
              idEstacao: number,
              ramal: number,
              ticketHistorico: TicketHistorico[],
              agendamentosTecnico: AgendamentoGeral[],
              qtdeOSAb: number,
              peso: number,
              data: string,
              pesoSegunda: number,
              pesoTerca: number,
              pesoQuarta: number,
              pesoQuinta: number,
              pesoSexta: number,
              pesoSabado: number,
              pesoDomingo: number,
              solicitaAjuda: string) {

    this.idTecnico = idTecnico;
    this.nomeTecnico = nomeTecnico;
    this.idEspecialidadeTecnico = idEspeciliadadeTecnico;
    this.especialidadeTecnico = especialidadeTecnico;
    this.departamentoTecnico = departamentoTecnico;
    this.fkIdWebAtividadeGeral = fkIdWebAtividadeGeral;
    this.qtdeOSDia = qtdeOSDia;
    this.idEstacao = idEstacao;
    this.ramal = ramal;
    this.ticketsHistorico = ticketHistorico;
    this.agendamentosTecnico = agendamentosTecnico;
    this.qtdeOSAb = qtdeOSAb;
    this.peso = peso;
    this.data = data;
    this.pesoSegunda = pesoSegunda;
    this.pesoTerca = pesoTerca;
    this.pesoQuarta = pesoQuarta;
    this.pesoQuinta = pesoQuinta;
    this.pesoSexta = pesoSexta;
    this.pesoSabado = pesoSabado;
    this.pesoDomingo = pesoDomingo;
    this.solicitaAjuda = solicitaAjuda;


  }


}
