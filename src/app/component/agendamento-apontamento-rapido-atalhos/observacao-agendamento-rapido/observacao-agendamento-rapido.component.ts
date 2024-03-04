import { Component, HostListener } from '@angular/core';
import { AgendamentoRapidoAtalhosComponent } from '../agendamento-rapido-atalhos/agendamento-rapido-atalhos.component';

@Component({
  selector: 'app-observacao-agendamento-rapido',
  templateUrl: './observacao-agendamento-rapido.component.html',
  styleUrls: ['./observacao-agendamento-rapido.component.scss']
})
export class ObservacaoAgendamentoRapidoComponent {

  lblTicket = ""
  lblObservacao = ""
  observacaoModel = ""
  ticketModel = ""

  hBoxTicket = false
  hBoxObservacao = false
  hBoxRodapeObservacao = false

  left = 0
  top = 0

  larguraTotal = window.innerWidth;
  alturaTotal = window.innerHeight;

  agendamentoRapidoAtalho!: AgendamentoRapidoAtalhosComponent

  callback!: Function

  posicionar(left: number, top: number, callback: Function) {
    this.ticketModel = ""
    this.observacaoModel = ""
    this.callback = callback

    if (this.alturaTotal < top + 200) {
      this.top = this.alturaTotal - 150
    }
    this.left = left
    this.hBoxRodapeObservacao = this.hBoxRodapeObservacao ? false : true
  }

  salvarAgendamentoRapidoComEvento(event: KeyboardEvent) {
    if (event.key == 'Enter') {
      this.callback()
      this.hBoxRodapeObservacao = false
    } else if (event.key == 'Escape') {
      this.hBoxRodapeObservacao = false
    }
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.hBoxRodapeObservacao = false
    }
  }
}
