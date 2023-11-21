import { Component } from '@angular/core';

@Component({
  selector: 'app-agendamento-tecnico',
  templateUrl: './agendamento-tecnico.component.html',
  styleUrls: ['./agendamento-tecnico.component.scss']
})
export class AgendamentoTecnicoComponent {

  visible = false;

  open(){
    this.visible = true;
  }

  closed(){
    this.visible = false;
  }
}
