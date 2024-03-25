import { Component } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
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

@Component({
  selector: 'app-listagem-fechar-os-projeto',
  templateUrl: './listagem-fechar-os-projeto.component.html',
  styleUrls: ['./listagem-fechar-os-projeto.component.scss']
})
export class ListagemFecharOsProjetoComponent {
  loading = false
  visible = true
  marcarTodos = false
  valorFiltroEquipe = ""
  valorFiltroMilestone = ""
  opcoesFiltroMilestone = []
  opcoesFiltroEquipe = []
  rows = new Array()
  cmbUsuario = new Array()
  idEquipes = new Array()
  cmbEquipe = new Array()
  cmbProjeto = new Array()

  constructor(private _equipeService: EquipeService,
              private _notificationService: NotificationService,
              private _projetoService: ProjetoService,
              private _ticketService: TicketService,
              private _homeComponent: HomeComponent){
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
      console.log('filtro ',filtro);
      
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
      let res = await this._ticketService.listarOSProjeto(filtro)
      if(AmfUtil.validarResponse(res)){
        console.log(res.data.body);
        
        this.rows = res.data.body
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  closed(){
    this.visible = false
  }

  editarTicket(ticket: any){
    this._homeComponent.openTicket(ticket)
  }

  marcarTodosCheck(event: any){
    console.log(this.marcarTodos);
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

  chkMarcar_change(row: any){

  }

}
