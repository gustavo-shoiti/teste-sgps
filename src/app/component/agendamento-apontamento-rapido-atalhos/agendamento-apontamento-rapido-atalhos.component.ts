import { Component } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';

@Component({
  selector: 'app-agendamento-apontamento-rapido-atalhos',
  templateUrl: './agendamento-apontamento-rapido-atalhos.component.html',
  styleUrls: ['./agendamento-apontamento-rapido-atalhos.component.scss']
})
export class AgendamentoApontamentoRapidoAtalhosComponent {

  idTipoAgendamentoRapido = ""
  solicitaDescricaoAgendamento = ""
  solicitaTicketAgendamento = ""
  descricaoAgendamento = ""

  telaObservacaoAgendamentoRapidoModel = ""
   

  telaObservacaoAgendamentoRapido = false

  agendamentoTecnico = new AgendamentoGeral();

  constructor(private _alertService: AlertService,
              private _notificationService: NotificationService){}

  realizarAgendamentoTecnicoRapido( idTipoAgendamento: string, ocultarCampoObservacao: boolean = false, ocultarCampoTicket: boolean = false ){
    if( idTipoAgendamento == "" || idTipoAgendamento == "-1" ) {
      this._notificationService.error(AlertConst.TITLE_DEFAULT, "Selecione uma atribuição para o Tipo de Agendamento no menu Sistema > Parâmetros")
      return
    }

    this.idTipoAgendamentoRapido = idTipoAgendamento;

    if( ocultarCampoObservacao ) {
      this.esconderCampoObservacao();
    }
    
    if( ocultarCampoTicket ){
      this.esconderCampoTicket();
    }
    
    this.localizarAgendamentoTecnico();
  }

  esconderCampoObservacao(){
    this.telaObservacaoAgendamentoRapido = false
  }

  esconderCampoTicket(){
    this.telaObservacaoAgendamentoRapido = false
  }

  localizarAgendamentoTecnico() {
    if( this.agendamentoTecnico.id > 0 ) {
      try {
        
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
      }
    } else {
      if( this.solicitaDescricaoAgendamento == "S" ) {
        this.exibirCampoObservacao();
      } 
      if( this.solicitaTicketAgendamento == "S" ){
        this.exibirCampoTicket();
      }
      
      if(this.solicitaDescricaoAgendamento != "S" && this.solicitaTicketAgendamento != "S"){
        this.salvarAgendamentoRapido();
      }else{
        this.telaObservacaoAgendamentoRapido = true;
      }
    }
  }

  exibirCampoObservacao(){
    this.telaObservacaoAgendamentoRapido = true
    	
    if( this.solicitaDescricaoAgendamento == "S" ) {
      this.telaObservacaoAgendamentoRapidoModel = "Descrição " + this.descricaoAgendamento
    }
  }

  exibirCampoTicket(){
    this.telaObservacaoAgendamentoRapido = true;
    
    if(this.telaObservacaoAgendamentoRapido){

    }
    
    if( this.solicitaTicketAgendamento == "S" ){
      this.telaObservacaoAgendamentoRapidoModel = "Ticket " + this.descricaoAgendamento
    }
    
  }

  salvarAgendamentoRapido(): void {	
    if( this.solicitaDescricaoAgendamento == "S" ) {
  
      if( this.telaObservacaoAgendamentoRapidoModel == "" ) {
        this._notificationService.error(AlertConst.TITLE_DEFAULT, "Digite a descrição do agendamento")
        return;
      } else if( this.telaObservacaoAgendamentoRapidoModel.length < 6 ) {
        this._notificationService.error(AlertConst.TITLE_DEFAULT, "A descrição deve ter no mínimo 6 caracteres!")
        return;
      }
    }
    
    this.agendarTecnico();
  }

  agendarTecnico(){

  }
}
