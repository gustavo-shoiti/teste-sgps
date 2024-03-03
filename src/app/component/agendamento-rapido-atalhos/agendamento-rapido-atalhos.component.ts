import { Component, OnInit } from "@angular/core"
import { AlertConst } from "src/app/const/alert-const"
import { FiltroConst } from "src/app/const/filtro-const"
import { NotificationConst } from "src/app/const/notification-const"
import { Filtro } from "src/app/model/filtro/filtro"
import { AgendamentoGeral } from "src/app/model/web/agendamento-geral"
import { AgendamentoRapido } from "src/app/model/web/agendamento-rapido"
import { AtividadeGeral } from "src/app/model/web/atividade-geral"
import { Usuario } from "src/app/model/web/usuario"
import { AlertService } from "src/app/service/shared/alert.service"
import { NotificationService } from "src/app/service/shared/notification.service"
import { AgendamentoGeralSuporteService } from "src/app/service/web/agendamento-geral-suporte.service"
import { AgendamentoRapidoService } from "src/app/service/web/agendamento-rapido.service"
import { UsuarioStorageService } from "src/app/storage/web/usuario-storage.service"
import { AmfUtil } from "src/app/util/amf-util"
import { DateField } from "src/app/util/date-field-util"


@Component({
  selector: 'app-agendamento-rapido-atalhos',
  templateUrl: './agendamento-rapido-atalhos.component.html',
  styleUrls: ['./agendamento-rapido-atalhos.component.scss']
})
export class AgendamentoRapidoAtalhosComponent implements OnInit {

  idTipoAgendamentoRapido = ""
  solicitaDescricaoAgendamento = ""
  solicitaTicketAgendamento = ""
  descricaoAgendamento = ""

  telaObservacaoAgendamentoRapidoModel = ""
  idTipoUltimoAgendamentoRapido = ""
   
  telaObservacaoAgendamentoRapido = false
  criouAgendamentoRapido = false;

  agendamentoTecnico = new AgendamentoGeral()

  usuario = new Usuario

  agendamentosRapidos: any[] = []
  _agendamentosTecnico = []

  constructor(private _alertService: AlertService,
              private _notificationService: NotificationService,
              private _usuarioServiceStorage: UsuarioStorageService,
              private _agendamentoGeralSuporteService: AgendamentoGeralSuporteService,
              private _agendamentoRapido: AgendamentoRapidoService){

    this.usuario = _usuarioServiceStorage.get()
  }

  ngOnInit(){
    this.listarAgendamentoRapido()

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
    this.listarAgendamentoTecnico();
  }

  private async listarAgendamentoTecnico(){
    let filtros = new Array()
    filtros.push(new Filtro( FiltroConst.AGENDAMENTO_TECNICO_FK_ID_TECNICO, this.usuario.tabven.codigo.toString()))
    filtros.push(new Filtro( FiltroConst.AGENDAMENTO_TECNICO_STATUS, "IS NULL" ))

    try {
      let res = await this._agendamentoGeralSuporteService.listar(filtros)
      if(AmfUtil.validarResponse(res)){
        this._agendamentosTecnico = res.data.body
        // limparEstadoBotoes();
        this.idTipoUltimoAgendamentoRapido = ""
        let dataHoje: String = DateField.dateToString(new Date(), "YYYY/MM/DD")
        
        //caso exixtir agendamentos tecnicos nao finalizado
        if( this._agendamentosTecnico.length > 0 ) {

          this._agendamentosTecnico.forEach((agendamentos: AgendamentoGeral) => {
            if( agendamentos.dataFim == null ) {
              if( agendamentos.dataInicio == dataHoje ) {
                this.agendamentoTecnico = agendamentos;
              }
              
              this.idTipoUltimoAgendamentoRapido = agendamentos.atividadeGeral?.id.toString() || "";
            }
          });
          
          
          if( this.idTipoUltimoAgendamentoRapido == "" ) {
            this.agendamentoTecnico = new AgendamentoGeral();
          }
        }
        this.listarAgendamentoRapido();
      }

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT,error.message)
    }

  }

  private async listarAgendamentoRapido(){
    let filtros= new Array()
    filtros.push(new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_USUARIO, this.usuario.id.toString()))
    filtros.push(new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_DEPARTAMENTO, this.usuario.departamento.id.toString()))

    try {
      let res = await this._agendamentoRapido.listar(filtros)
      if(AmfUtil.validarResponse(res)){
        this.agendamentosRapidos = res.data.body

        this.agendamentosRapidos.forEach(ag =>{
          ag['click'] = false
        })

        console.log('agendamentoRapido ', this.agendamentosRapidos);
        

        if(!this.criouAgendamentoRapido){
          this.criarAgendamentosRapidos();
        }

        this.verificarUltimoAgendamento()
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT,error.message)
    }
  }

  criarAgendamentosRapidos(){

  }

  verificarUltimoAgendamento(){

  }

  acaoAgendamento(agendamentoRapidos: any){
    console.log(agendamentoRapidos.id);
    this.agendamentosRapidos.forEach(ag => {
      if(ag.id == agendamentoRapidos.id)
        ag.click ? ag.click = false : ag.click = true 
      });

      this.realizarAgendamentoSuporteTecnicoRapido(agendamentoRapidos.idTipoAgendamentoTecnico, agendamentoRapidos.solicitaDescricao, agendamentoRapidos.solicitaTicket, agendamentoRapidos.descricao);

  }
  realizarAgendamentoSuporteTecnicoRapido(idTipoAgendamento: string, solicitaDescAgendamentoRapido: string, solicitaTicketAgendamentoRapido: string, descricao:string){
    this.idTipoAgendamentoRapido = idTipoAgendamento;
    this.solicitaDescricaoAgendamento = solicitaDescAgendamentoRapido;
    this.solicitaTicketAgendamento = solicitaTicketAgendamentoRapido;
    this.descricaoAgendamento = descricao;
    
    this.localizarAgendamentoTecnico();
  }
  
}
