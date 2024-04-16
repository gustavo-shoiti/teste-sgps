import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-cadastro-solucao-ticket',
  templateUrl: './cadastro-solucao-ticket.component.html',
  styleUrls: ['./cadastro-solucao-ticket.component.scss']
})
export class CadastroSolucaoTicketComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  txtMotivo = ""

  callback!: Function

  constructor(private _notificacaoService: NotificationService){}

  open(callback: Function){
    this.modal.show();
    this.callback = callback
  }

  salvar(){    
    if(this.txtMotivo.length < 6){
      this._notificacaoService.error(AlertConst.TITLE_DEFAULT, "Preencha a solução das O.S com no minimo 6 caracteres")
      return
    }    
    this.callback(this.txtMotivo)

    this.closed()
  }

  closed(){
    this.txtMotivo = ""
    this.modal.hide();
  }
}
