import { AgendamentoGeral } from './agendamento-geral';

export class MonitorOperacaoAgendamento {
  _explicitType: string = 'web.MonitorOperacaoAgendamento';

  id: number;
  usuario: string;
  idTecnico: string;
  idEspecialidadeTecnico: string;
  especialidadeTecnico: string;
  nomeTecnico: string;
  agendamentosTecnico: AgendamentoGeral[];
  qtdeOSDia: string;
  qtdeOSAb: string;
  cliente: string;
  data: string;
  pesoSegunda: number;
  pesoTerca: number;
  pesoQuarta: number;
  pesoQuinta: number;
  pesoSexta: number;
  pesoSabado: number;
  pesoDomingo: number;


  constructor (
    id?: number,
    usuario?: string,
    idTecnico?: string,
    idEspecialidadeTecnico?: string,
    especialidadeTecnico?: string,
    nomeTecnico?: string,
    agendamentosTecnico?: AgendamentoGeral[],
    qtdeOSDia?: string,
    qtdeOSAb?: string,
    cliente?: string,
    data?: string,
    pesoSegunda?: number,
    pesoTerca?: number,
    pesoQuarta?: number,
    pesoQuinta?: number,
    pesoSexta?: number,
    pesoSabado?: number,
    pesoDomingo?: number,
    ) {
    this.id = id || 0;
    this.usuario = usuario || '';
    this.idTecnico = idTecnico || '';
    this.idEspecialidadeTecnico = idEspecialidadeTecnico || '';
    this.especialidadeTecnico = especialidadeTecnico || '';
    this.nomeTecnico = nomeTecnico || '';
    this.agendamentosTecnico = agendamentosTecnico || [];
    this.qtdeOSDia = qtdeOSDia || '';
    this.qtdeOSAb = qtdeOSAb || '';
    this.cliente = cliente || '';
    this.data = data || '';
    this.pesoSegunda = pesoSegunda || 0;
    this.pesoTerca = pesoTerca || 0;
    this.pesoQuarta = pesoQuarta || 0;
    this.pesoQuinta = pesoQuinta || 0;
    this.pesoSexta = pesoSexta || 0;
    this.pesoSabado = pesoSabado || 0;
    this.pesoDomingo = pesoDomingo || 0;
  }
}
