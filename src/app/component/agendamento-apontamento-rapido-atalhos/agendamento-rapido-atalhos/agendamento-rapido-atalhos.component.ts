import { Component, OnInit, ViewChild } from "@angular/core"
import { AlertConst } from "src/app/const/alert-const"
import { FiltroConst } from "src/app/const/filtro-const"
import { NotificationConst } from "src/app/const/notification-const"
import { Filtro } from "src/app/model/filtro/filtro"
import { AgendamentoGeral } from "src/app/model/web/agendamento-geral"
import { Usuario } from "src/app/model/web/usuario"
import { AlertService } from "src/app/service/shared/alert.service"
import { NotificationService } from "src/app/service/shared/notification.service"
import { AgendamentoGeralSuporteService } from "src/app/service/web/agendamento-geral-suporte.service"
import { AgendamentoRapidoService } from "src/app/service/web/agendamento-rapido.service"
import { UsuarioStorageService } from "src/app/storage/web/usuario-storage.service"
import { AmfUtil } from "src/app/util/amf-util"
import { DateField } from "src/app/util/date-field-util"
import { ObservacaoAgendamentoRapidoComponent } from "../observacao-agendamento-rapido/observacao-agendamento-rapido.component"
import { UtilitarioService } from "src/app/service/web/utilitario.service"
import { NotificacaoRetornoComponent } from "../notificacao-retorno/notificacao-retorno.component"
import { MonitorOperacaoAtendimentoService } from "src/app/service/web/monitor-operacao-atendimento.service"
import { TipoAtendimento } from "src/app/const/tipo-atendimento"


@Component({
  selector: 'app-agendamento-rapido-atalhos',
  templateUrl: './agendamento-rapido-atalhos.component.html',
  styleUrls: ['./agendamento-rapido-atalhos.component.scss']
})
export class AgendamentoRapidoAtalhosComponent implements OnInit {

  @ViewChild('observacao') observacao !: ObservacaoAgendamentoRapidoComponent;
  @ViewChild('notificacaoRetorno') notificacaoRetorno !: NotificacaoRetornoComponent;

  idTipoAgendamentoRapido = ""
  solicitaDescricaoAgendamento = ""
  solicitaTicketAgendamento = ""
  descricaoAgendamento = ""
  horaAtual = ""

  idTipoUltimoAgendamentoRapido = ""

  telaObservacaoAgendamentoRapido = false
  criouAgendamentoRapido = false;

  agendamentoTecnico = new AgendamentoGeral()
  eventButton!: MouseEvent;
  usuario = new Usuario
  dataAtual: Date = new Date();

  agendamentosRapidos: any[] = []
  _agendamentosTecnico = []

  qdtRetorno = 0 
  intervalo: any;

  visivelRetorno = false
  constructor(private _alertService: AlertService,
    private _notificationService: NotificationService,
    private _usuarioServiceStorage: UsuarioStorageService,
    private _agendamentoGeralSuporteService: AgendamentoGeralSuporteService,
    private _agendamentoRapido: AgendamentoRapidoService,
    private _utilitarioService: UtilitarioService,
    private _monitorOperacoesAtendimentoService: MonitorOperacaoAtendimentoService){

    this.usuario = _usuarioServiceStorage.get()
  }

  ngOnInit() {
    this.listarAgendamentoTecnico()
    this.contarRetornos()
  }

  realizarAgendamentoTecnicoRapido(idTipoAgendamento: string, ocultarCampoObservacao: boolean = false, ocultarCampoTicket: boolean = false, eventButton: MouseEvent) {
    if (idTipoAgendamento == "" || idTipoAgendamento == "-1") {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Selecione uma atribuição para o Tipo de Agendamento no menu Sistema > Parâmetros")
      return
    }

    this.idTipoAgendamentoRapido = idTipoAgendamento

    if (ocultarCampoObservacao) {
      this.esconderCampoObservacao()
    }

    if (ocultarCampoTicket) {
      this.esconderCampoTicket()
    }

    this.localizarAgendamentoTecnico()
  }

  esconderCampoObservacao() {
    this.observacao.hBoxObservacao = false
  }

  esconderCampoTicket() {
    this.observacao.hBoxTicket = false
  }

  private async localizarAgendamentoTecnico() {
    if (this.agendamentoTecnico.id > 0) {
      try {
        let res = await this._agendamentoGeralSuporteService.localizarAberto(this.agendamentoTecnico.fkIdTecnico, this.agendamentoTecnico.atividadeGeral?.id)
        if (AmfUtil.validarResponse(res)) {
          this.agendamentoTecnico = res.data.body
          if (this.agendamentoTecnico.dataFim) {
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, "O Agendamento já foi finalizado!")
            this.limparEstadoBotoes();
            return
          }
          this._alertService.question(AlertConst.TITLE_ATENCAO, "Tem Certeza que Deseja Finalizar Agendamento de " + this.agendamentoTecnico.atividadeGeral?.nome + "?", () => {
            this.carregaDataAtual();
          })
        }
      } catch (error: any) {
        this.limparEstadoBotoes();
        this.agendamentoTecnico = new AgendamentoGeral();
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "O Agendamento já foi finalizado ou excluido!")
        this.criarNovoAoFecharAberto();
      }
    } else {
      if (this.solicitaDescricaoAgendamento == "S") {
        this.exibirCampoObservacao();
      }

      if (this.solicitaTicketAgendamento == "S") {
        this.exibirCampoTicket();
      }

      if (this.solicitaDescricaoAgendamento != "S" && this.solicitaTicketAgendamento != "S") {
        this.salvarAgendamentoRapido();
      } else {
        this.onObservacao()
      }
    }
  }

  onObservacao() {
    this.eventButton.preventDefault()
    this.observacao.posicionar(this.eventButton.pageX, this.eventButton.pageY, () => this.salvarAgendamentoRapido())
  }

  private limparEstadoBotoes() {

  }

  private async carregaDataAtual() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD")
      if (AmfUtil.validarResponse(res)) {        
        this.dataAtual = res.data.body
        this.horaAtualFinalServidor()
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  private async horaAtualFinalServidor() {
    try {
      let res = await this._utilitarioService.horarioAtual("HH:MM")
      if (AmfUtil.validarResponse(res)) {
        this.horaAtual = res.data.body        
        this.agendamentoTecnico.dataFim = DateField.dateFormat("DD/MM/YYYY",this.dataAtual.toString()) + " " + this.horaAtual + ":00";        
        let dataInicio: Date = new Date(this.agendamentoTecnico.dataInicio)
        this.agendamentoTecnico.dataInicio = DateField.dateToString(dataInicio, "DD/MM/YYYY") + " " + this.agendamentoTecnico.horaInicio + ":01";
        if (this.horaAtual == this.agendamentoTecnico.horaInicio) {
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não é possível finalizar agendamento com o mesmo minuto de Inicio e Fim")
          return;
        }

        this.salvarAgendamento()
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  private async salvarAgendamento() {
    try {
      this.agendamentoTecnico.sprint = 0
      let res = await this._agendamentoGeralSuporteService.salvar(this.agendamentoTecnico, [])
      if (AmfUtil.validarResponse(res)) {
        this.agendamentoTecnico = new AgendamentoGeral();
        this.criarNovoAoFecharAberto();
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  private criarNovoAoFecharAberto() {
    if (this.idTipoAgendamentoRapido != this.idTipoUltimoAgendamentoRapido) {
      if (this.solicitaDescricaoAgendamento == "S") {
        this.exibirCampoObservacao();
      }

      if (this.solicitaTicketAgendamento == "S") {
        this.exibirCampoTicket();
      }

      if (this.solicitaDescricaoAgendamento != "S" && this.solicitaTicketAgendamento != "S") {
        this.salvarAgendamentoRapido();
      } else {
        this.onObservacao();
      }
    } else {
      this.setaValorPadraoBotoes();
    }
  }

  exibirCampoObservacao() {
    this.observacao.hBoxObservacao = true
    if (this.solicitaDescricaoAgendamento == "S") {
      this.observacao.lblObservacao = "Descrição " + this.descricaoAgendamento
    }
  }

  exibirCampoTicket() {
    this.observacao.hBoxTicket = true
    if (this.solicitaTicketAgendamento == "S") {
      this.observacao.lblTicket = "Ticket " + this.descricaoAgendamento
    }
  }

  salvarAgendamentoRapido() {
    if (this.solicitaDescricaoAgendamento == "S") {
      if (this.observacao.observacaoModel == "") {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Digite a descrição do agendamento")
        return;
      } else if (this.observacao.observacaoModel.length < 6) {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "A descrição deve ter no mínimo 6 caracteres!")
        return;
      }
    }
    this.agendarTecnico();
  }

  agendarTecnico() {
    this.agendamentoTecnico = new AgendamentoGeral()
    this.agendamentoTecnico.id = 0
    this.agendamentoTecnico.fkIdTecnico = this.usuario.tabven.codigo
    this.agendamentoTecnico.tipo = "R"
    this.agendamentoTecnico.dataInicio = ""
    this.agendamentoTecnico.horaInicio = ""
    this.agendamentoTecnico.dataFim = ""
    this.agendamentoTecnico.tempo = 0
    this.agendamentoTecnico.ticket = 0
    this.agendamentoTecnico.fkCodcliCadcli = 0
    this.agendamentoTecnico.agendadoPor = this.usuario.tabven.nome;

    if (this.solicitaDescricaoAgendamento == "S") {
      this.agendamentoTecnico.descricao = this.observacao.observacaoModel
    } else if (this.solicitaDescricaoAgendamento != "S") {
      this.agendamentoTecnico.descricao = this.descricaoAgendamento;
    }

    if (this.solicitaTicketAgendamento == "S") {
      this.agendamentoTecnico.ticket = Number(this.observacao.ticketModel)
    }
    this.salvarAgendamentoTecnico(this.idTipoAgendamentoRapido)
  }

  async salvarAgendamentoTecnico(idTipoAgendamento: string) {
    try {
      let res = await this._agendamentoGeralSuporteService.salvarRapido(this.agendamentoTecnico, Number(idTipoAgendamento))
      if (AmfUtil.validarResponse(res)) {
        this.agendamentoTecnico = res.data.body
        this.setaValorPadraoBotoes();
      }
    } catch (error: any) {
      if (error.code != 6) {
        console.error(error)
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
        return
      }
      this._alertService.questionDinamic(AlertConst.TITLE_ATENCAO, "Já existe agendamento para esse horário!\n" +
        "Deseja substituir o(s) agendamento(s)?", "Sim", "Não", () => this.confirmarSubstituirAgendamentos(), null)
    }
  }

  async confirmarSubstituirAgendamentos() {
    try {
      let res = await this._agendamentoGeralSuporteService.excluirPorPeriodo(this.agendamentoTecnico, [])
      if (AmfUtil.validarResponse(res)) {
        this.agendamentoTecnico = res.data.body
        this.setaValorPadraoBotoes();
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  setaValorPadraoBotoes() {
    this.listarAgendamentoTecnico();
  }

  private async listarAgendamentoTecnico() {
    let filtros = new Array()
    filtros.push(new Filtro(FiltroConst.AGENDAMENTO_TECNICO_FK_ID_TECNICO, this.usuario.tabven.codigo.toString()))
    filtros.push(new Filtro(FiltroConst.AGENDAMENTO_TECNICO_STATUS, "IS NULL"))

    try {
      let res = await this._agendamentoGeralSuporteService.listar(filtros)
      if (AmfUtil.validarResponse(res)) {
        this._agendamentosTecnico = res.data.body
        this.idTipoUltimoAgendamentoRapido = ""
        let dataHoje: String = DateField.dateToString(new Date(), "YYYY/MM/DD")
        if (this._agendamentosTecnico.length > 0) {
          this._agendamentosTecnico.forEach((agendamentos: AgendamentoGeral) => {
            if (agendamentos.dataFim == null) {
              if (agendamentos.dataInicio == dataHoje) {
                this.agendamentoTecnico = agendamentos;
              }
              this.idTipoUltimoAgendamentoRapido = agendamentos.atividadeGeral?.id.toString() || "";
            }
          });
          if (this.idTipoUltimoAgendamentoRapido == "") {
            this.agendamentoTecnico = new AgendamentoGeral();
          }
        }
        this.listarAgendamentoRapido();
      }

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }

  }

  private async listarAgendamentoRapido() {
    let filtros = new Array()
    filtros.push(new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_USUARIO, this.usuario.id.toString()))
    filtros.push(new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_DEPARTAMENTO, this.usuario.departamento.id.toString()))

    try {
      let res = await this._agendamentoRapido.listar(filtros)
      if (AmfUtil.validarResponse(res)) {
        this.agendamentosRapidos = res.data.body

        this.agendamentosRapidos.forEach(ag => {
          ag['click'] = false
        })
        if (!this.criouAgendamentoRapido) {
          this.criarAgendamentosRapidos();
        }

        this.verificarUltimoAgendamento()
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  criarAgendamentosRapidos() {

  }

  verificarUltimoAgendamento() {
    this.agendamentosRapidos.forEach(btns => {
      if (this.idTipoUltimoAgendamentoRapido == btns.fkIdWebAtividadeGeral) {
        btns.click = true
      } else {
        btns.click = false
      }
    });
  }

  acaoAgendamento(agendamentoRapidos: any, eventButton: MouseEvent) {
    this.eventButton = eventButton
    this.notificacaoRetorno.notificacaRetorno = false
    this.esconderCampoObservacao();
    this.esconderCampoTicket();
    this.realizarAgendamentoSuporteTecnicoRapido(agendamentoRapidos.fkIdWebAtividadeGeral, agendamentoRapidos.atividadeGeral.descricaoObrigatorio, agendamentoRapidos.atividadeGeral.ticketObrigatorio, agendamentoRapidos.atividadeGeral.nome);

  }
  realizarAgendamentoSuporteTecnicoRapido(idTipoAgendamento: string, solicitaDescAgendamentoRapido: string, solicitaTicketAgendamentoRapido: string, descricao: string) {
    this.idTipoAgendamentoRapido = idTipoAgendamento;
    this.solicitaDescricaoAgendamento = solicitaDescAgendamentoRapido;
    this.solicitaTicketAgendamento = solicitaTicketAgendamentoRapido;
    this.descricaoAgendamento = descricao;

    this.localizarAgendamentoTecnico();
  }

  onClickRetorno(eventButton: MouseEvent){
    this.eventButton = eventButton
    this.observacao.hBoxRodapeObservacao = false

    this.visivelRetorno = this.visivelRetorno ? false : true

    this.eventButton.preventDefault()
    this.notificacaoRetorno.posicionar(this.eventButton.pageX, this.eventButton.pageY)
    this.notificacaoRetorno.open(this.visivelRetorno)
  }

   async contarRetornos(){

    this.intervalo = setInterval(async () => {
      let res = await this._monitorOperacoesAtendimentoService.listarOSTipoRetorno()
        
      if(AmfUtil.validarResponse(res)){
        let arrayGridAdicionado = new Array();
        let retorno = res.data.body        
        if(retorno.length > 0){
            let arrayGrid: any[] = retorno[0].ticketsHistorico
            for (let i = 0; i < arrayGrid.length; i++) {
              if(arrayGrid[i].tipoAtendimento == TipoAtendimento.VALOR_RETORNO || arrayGrid[i].tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
                arrayGridAdicionado.push(arrayGrid[i]);
              }
            }
        }
        this.qdtRetorno = arrayGridAdicionado.length ;
      }
    }, 10000);
  }

}
