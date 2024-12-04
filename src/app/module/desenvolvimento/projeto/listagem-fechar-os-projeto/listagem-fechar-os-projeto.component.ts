import { Component, HostListener, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Ticket } from 'src/app/model/trac/ticket';
import { Equipe } from 'src/app/model/web/equipe';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { CadastroSolucaoTicketComponent } from '../listagem-fechar-od-projeto/cadastro-solucao-ticket/cadastro-solucao-ticket.component';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-listagem-fechar-os-projeto',
  templateUrl: './listagem-fechar-os-projeto.component.html',
  styleUrls: ['./listagem-fechar-os-projeto.component.scss']
})
export class ListagemFecharOsProjetoComponent {
  @ViewChild("modalCadastroSolucaoTicket") modalCadastroSolucaoTicket!: CadastroSolucaoTicketComponent

  loading = false
  loadingFechando = false
  visible = false
  marcarTodos = false

  valorFiltroEquipe = ""
  valorFiltroMilestone = ""
  solucao = ""

  opcoesFiltroMilestone = []
  opcoesFiltroEquipe = []

  rows = new Array()
  cmbUsuario = new Array()
  idEquipes = new Array()
  cmbEquipe = new Array()
  cmbProjeto = new Array()
  cardName: string = "listagem-fechar-os-projeto"

  constructor(private _equipeService: EquipeService,
              private _notificationService: NotificationService,
              private _projetoService: ProjetoService,
              private _ticketService: TicketService,
              private _homeComponent: HomeComponent,
              private _ordemServicoService: OrdemServicoService,
              private _cardManagerService: CardmanagerService){
    this.listarEquipes();
  }

  open(){
    this.visible = true
    this.listarEquipes();
  }

  private async listarEquipes(){
    try {
      let filtro = new Array(new Filtro(FiltroConst.EQUIPE_SEM_PROJETO, Equipe.POSSUI_PROJETO))
      let res = await this._equipeService.listar(filtro);
      if (AmfUtil.validarResponse(res)) {
        this.cmbEquipe = res.data.body;
        this.idEquipes = res.data.body.map(
          (equipe: any) => new Object({ descricao: equipe.descricao, valor: equipe.id })
        );
        this.opcoesFiltroEquipe = res.data.body.map(
          (equipe: any) => new Option(equipe.descricao, equipe.id)
        );
      }
    } catch (e: any) {
      console.error('ListarTicketComponent.laodEquipes', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarProjetos(){
    let filtro = new Array(new Filtro( FiltroConst.PROJETO_ID_EQUIPE, this.valorFiltroEquipe ))
    try {      
      let res = await this._projetoService.listarAbertos(filtro)
      if(AmfUtil.validarResponse(res)){
        this.cmbProjeto = res.data.body
        this.opcoesFiltroMilestone = res.data.body.map(
          (projeto: any) => new Option(projeto.milestoneAtivo, projeto.id)
        )
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);

    }
  }

  async listar(){
    if(!this.valorFiltroMilestone){
      return
    }
    let milestoneAtivo = this.cmbProjeto.find(projeto => projeto.id == this.valorFiltroMilestone).milestoneAtivo
    let filtro = new Array(new Filtro( FiltroConst.TICKET_MILESTONE, milestoneAtivo ), new Filtro( FiltroConst.TICKET_STATUS, Ticket.STATUS_NEW ))    
    try {
      this.loading = true
      let res = await this._ticketService.listarOSProjeto(filtro)
      if(AmfUtil.validarResponse(res)){
        this.rows = res.data.body
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.loading = false
  }

  onClose(){
    this.visible = false
    this.valorFiltroEquipe = ""
    this.valorFiltroMilestone = ""
    this.solucao = ""
    this.marcarTodos = false
  
    this.opcoesFiltroMilestone = []
    this.opcoesFiltroEquipe = []
  
    this.rows = new Array()
    this.cmbUsuario = new Array()
    this.idEquipes = new Array()
    this._cardManagerService.removeCard(this.cardName);
  }

  editarTicket(ticket: any){
    this._homeComponent.openTicket(ticket)
  }

  marcarTodosCheck(){
    this.marcarTodos = this.marcarTodos ? false : true
    if(this.marcarTodos){
      this.rows.forEach(ticket => {
        ticket.check = true
      })
    }else{
      this.rows.forEach(ticket => {
        ticket.check = false
      })
    }
  }

  verificaCheck(id: any){
    this.rows.forEach(element => {
      if(element.id == id){
        element.check  = element.check?  false : true;
      }
    })
    
    if (this.rows.find(ticket => !ticket.check)) {
      this.marcarTodos = false;
      return;
    }
    this.marcarTodos = true;
  }

  abrirTelaCadastroSolucaoTicket(){
    let possuiTicketSelecionado: boolean =  false

    this.rows.forEach(ticket => {
      if(ticket.check){
        possuiTicketSelecionado = true
        return
      }
    });

    if(!possuiTicketSelecionado){
      this._notificationService.error(NotificationConst.TITLE_DEFAULT,"Seleciona ao menos uma O.S")
      return
    }

    this.modalCadastroSolucaoTicket.open((txtSolucao: string) => {
      this.solucao = txtSolucao
      this.salvar()
    } )    
   
  }

  async salvar(){
    var ticketsSelecionados = new Array(); 

    this.rows.forEach(ticket => {
      if (ticket.check) {
        ticketsSelecionados.push(ticket.id);
      }
    });

    try {
      this.loadingFechando = true
      await this._ordemServicoService.finalizarOrdensDeServico(ticketsSelecionados, this.solucao)
      this._notificationService.success(NotificationConst.TITLE_SUCCESS,"Ordens de servico finalizadas com sucesso!")
      this.listar()
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.loadingFechando = false
      
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }

}
