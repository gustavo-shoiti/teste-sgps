import { Component } from "@angular/core"
import { AlertConst } from "src/app/const/alert-const"
import { NotificationConst } from "src/app/const/notification-const"
import { AgendamentoGeral } from "src/app/model/web/agendamento-geral"
import { Usuario } from "src/app/model/web/usuario"
import { AlertService } from "src/app/service/shared/alert.service"
import { NotificationService } from "src/app/service/shared/notification.service"
import { AgendamentoGeralSuporteService } from "src/app/service/web/agendamento-geral-suporte.service"
import { UsuarioStorageService } from "src/app/storage/web/usuario-storage.service"
import { AmfUtil } from "src/app/util/amf-util"


@Component({
  selector: 'app-agendamento-rapido-atalhos',
  templateUrl: './agendamento-rapido-atalhos.component.html',
  styleUrls: ['./agendamento-rapido-atalhos.component.scss']
})
export class AgendamentoRapidoAtalhosComponent {

  idTipoAgendamentoRapido = ""
  solicitaDescricaoAgendamento = ""
  solicitaTicketAgendamento = ""
  descricaoAgendamento = ""

  telaObservacaoAgendamentoRapidoModel = ""
   
  telaObservacaoAgendamentoRapido = false

  agendamentoTecnico = new AgendamentoGeral()

  usuario = new Usuario

  constructor(private _alertService: AlertService,
              private _notificationService: NotificationService,
              private _usuarioServiceStorage: UsuarioStorageService,
              private _agendamentoGeralSuporteService: AgendamentoGeralSuporteService){
                this.usuario = _usuarioServiceStorage.get()
              }

  realizarAgendamentoTecnicoRapido( idTipoAgendamento: string, ocultarCampoObservacao: boolean = false, ocultarCampoTicket: boolean = false ){
    if( idTipoAgendamento == "" || idTipoAgendamento == "-1" ) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Selecione uma atribuição para o Tipo de Agendamento no menu Sistema > Parâmetros")
      return
    }

    this.idTipoAgendamentoRapido = idTipoAgendamento

    if( ocultarCampoObservacao ) {
      this.esconderCampoObservacao()
    }
    
    if( ocultarCampoTicket ){
      this.esconderCampoTicket()
    }
    
    this.localizarAgendamentoTecnico()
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
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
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
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Digite a descrição do agendamento")
        return;
      } else if( this.telaObservacaoAgendamentoRapidoModel.length < 6 ) {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "A descrição deve ter no mínimo 6 caracteres!")
        return;
      }
    }
    
    this.agendarTecnico();
  }

  agendarTecnico(){
    this.agendamentoTecnico = new AgendamentoGeral()
    this.agendamentoTecnico.id = 0
    this.agendamentoTecnico.fkIdTecnico = this.usuario.tabven.codigo
    this.agendamentoTecnico.tipo = "R"
    //Pega a data e hora atual no servidor...
    this.agendamentoTecnico.dataInicio = ""
    this.agendamentoTecnico.horaInicio = ""
    this.agendamentoTecnico.dataFim = ""
    this.agendamentoTecnico.tempo = 0
    this.agendamentoTecnico.ticket = 0
    this.agendamentoTecnico.fkCodcliCadcli = 0
    this.agendamentoTecnico.agendadoPor = this.usuario.tabven.nome;
    
    if( this.solicitaDescricaoAgendamento == "S" ) {
      this.agendamentoTecnico.descricao = this.telaObservacaoAgendamentoRapidoModel
    } else if( this.solicitaDescricaoAgendamento != "S" ) {
      this.agendamentoTecnico.descricao = this.descricaoAgendamento;
    }
    
    if( this.solicitaTicketAgendamento == "S" ){
      this.agendamentoTecnico.ticket = Number(this.telaObservacaoAgendamentoRapidoModel )
    }
    this.salvarAgendamentoTecnico( this.idTipoAgendamentoRapido )
  }

  async salvarAgendamentoTecnico(idTipoAgendamento: string){
    try {
      let res = await this._agendamentoGeralSuporteService.salvarRapido(this.agendamentoTecnico, Number(idTipoAgendamento))
      if(AmfUtil.validarResponse(res)){
        this.agendamentoTecnico = res.data.body
        this.setaValorPadraoBotoes();
      }
    } catch (error: any) {
      if(error.code != 6){
        console.error(error)
        this._notificationService.error(NotificationConst.TITLE_DEFAULT,error.message)
        return
      }
      this._alertService.questionDinamic(AlertConst.TITLE_ATENCAO, "Já existe agendamento para esse horário!\n" +
        "Deseja substituir o(s) agendamento(s)?","Sim","Não", () => this.confirmarSubstituirAgendamentos(), null)
    }
  }

  async confirmarSubstituirAgendamentos(){
    try {
      let res = await this._agendamentoGeralSuporteService.excluirPorPeriodo(this.agendamentoTecnico, [])
      if(AmfUtil.validarResponse(res)){
        this.agendamentoTecnico = res.data.body
		    this.setaValorPadraoBotoes();
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT,error.message)
    }
  }

  setaValorPadraoBotoes(){

  }
}
