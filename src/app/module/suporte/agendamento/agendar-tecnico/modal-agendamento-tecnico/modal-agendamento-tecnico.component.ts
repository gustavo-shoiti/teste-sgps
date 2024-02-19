import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { Component, OnInit, ViewChild } from '@angular/core';
import { AgendarTecnicoComponent } from '../agendar-tecnico.component';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-modal-agendamento-tecnico',
  templateUrl: './modal-agendamento-tecnico.component.html',
  styleUrls: ['./modal-agendamento-tecnico.component.scss']
})
export class ModalAgendamentoTecnicoComponent {

  @ViewChild('modalAgendamentoTecnico') modalAgendamentoTecnico!: ModalBasicComponent;
  @ViewChild('AgendarTecnicoComponent') agendarTecnico!: AgendarTecnicoComponent;

  open(){
    this.modalAgendamentoTecnico.show();
  }

  alterarRegistro(agendamento: AgendamentoGeral){
    this.modalAgendamentoTecnico.show();
    this.agendarTecnico.editaAgendamento(agendamento);
  }
}
