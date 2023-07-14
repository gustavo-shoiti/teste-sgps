import { Ticket } from "../trac/ticket";

export class Quadro {

  _explicitType: string = 'web.Quadro';

  id: number
  idTecnico: number;
  nomeQuadro: String;
  filtroStatus: String;
  filtroTecnico: number;
  filtroSprint: number;
  filtroEquipe: number;
  ticketQuadro: Ticket[] = new Array<Ticket>();
  quantidadeticket: number = 0;

  constructor(id?: number,
              idTecnico?: number,
              nomeQuadro?: String,
              filtroStatus?: String,
              filtroTecnico?: number,
              filtroSprint?: number,
              filtroEquipe?: number,
              ticketQuadro?: Ticket[],
              quantidadeticket?: number) {
    this.id = id || 0;
    this.idTecnico = idTecnico || 0;
    this.nomeQuadro = nomeQuadro || '';
    this.filtroStatus = filtroStatus || '';
    this.filtroTecnico = filtroTecnico || 0;
    this.filtroSprint = filtroSprint || 0;
    this.filtroEquipe = filtroEquipe || 0;
    this.ticketQuadro = ticketQuadro || new Array<Ticket>();
    this.quantidadeticket = quantidadeticket || 0;
  }
}
