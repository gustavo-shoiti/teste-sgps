import { Component, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { NotificationConst } from 'src/app/const/notification-const';
import { UsuarioAcaoConst } from 'src/app/const/usuario-acao-const';
import { Ticket } from 'src/app/model/trac/ticket';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { TicketCustomService } from 'src/app/service/web/ticket-custom.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { FunctionsUtil } from 'src/app/util/functions-util';

@Component({
  selector: 'app-listagem-tickets-pesquisa',
  templateUrl: './listagem-tickets-pesquisa.component.html',
  styleUrls: ['./listagem-tickets-pesquisa.component.scss']
})
export class ListagemTicketsPesquisaComponent {

  @ViewChild('modalListagemTicketsPesquisa') modalListagemTicketsPesquisa!: ModalBasicComponent

  _gdTickets = new Array()
  _gdPontosPorProduto = new Array()
  _usuarioAcao = new Array()

  _usuario: Usuario = new Usuario()

  carregando = false

  lblTotalPontos: string = ""
  lblTotalTicket: string = ""

  dragStartIndex: number = 0;
  dragOverIndex: number = 0;

  constructor(private _notificationService: NotificationService,
    private _homeComponent: HomeComponent,
    private _ticketCustomService: TicketCustomService,
    private _usuarioAcaoStorageService: UsuarioAcaoStorageService,
    private _usuarioSorageService: UsuarioStorageService
  ) {
    this._usuario = _usuarioSorageService.get()
    this._usuarioAcao = Object.assign(new Array(), this._usuarioAcaoStorageService.get());
  }

  closed() {
    this.modalListagemTicketsPesquisa.hide()
  }

  preencherGrid(arrayTickets: any[], totalPontos: string) {
    if (arrayTickets.length <= 0) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não há tickets a serem listados!")
      return;
    }
    this.modalListagemTicketsPesquisa.show()

    this._gdTickets = [...arrayTickets]

    FunctionsUtil.ordenarAsc("ordemPrioridade", this._gdTickets)

    this.lblTotalPontos = totalPontos
    this.lblTotalTicket = "Total de Tickets: " + arrayTickets.length

    let arrayTicketsOrdenado = new Array()
    arrayTickets.forEach(obj => {
      arrayTicketsOrdenado.push(obj)
    });

    FunctionsUtil.ordenarAsc("component", arrayTicketsOrdenado)

    let arrayPontosPorProduto = new Array();
    let produtoAtual: string = "";
    let pontosDoProdutoAtual: number = 0;

    arrayTicketsOrdenado.forEach(ticket => {
      if (ticket.type != Ticket.TIPO_ERRO &&
        ticket.type != Ticket.TIPO_ERRO_PARADA &&
        ticket.type != Ticket.TIPO_ERRO_RETORNO) {
        if (ticket.component == produtoAtual) {
          pontosDoProdutoAtual += Number(ticket.pontos);
        } else {
          if (produtoAtual != "") {
            arrayPontosPorProduto.push({ produto: produtoAtual, pontos: pontosDoProdutoAtual });
          }
          produtoAtual = ticket.component;
          pontosDoProdutoAtual = Number(ticket.pontos);
        }
      }
    });


    arrayPontosPorProduto.push({ produto: produtoAtual, pontos: pontosDoProdutoAtual });
    FunctionsUtil.ordenarAsc("pontos", arrayPontosPorProduto)
    this._gdPontosPorProduto = arrayPontosPorProduto

  }

  verificarStatusSP2(value: string): String {
    if (value && value.length >= 145) {
      return "OK";
    }
    return "";
  }

  statusRowClass(status: string): string {
    return status === 'closed' ? 'closed-row' : '';
  }

  buscarTicket(row: any) {
    this._homeComponent.openTicket(row.id)
    this.modalListagemTicketsPesquisa.hide()
  }

  async salvarOrdemPrioridadeTickets() {
    try {
      let res = await this._ticketCustomService.alterarPrioridadeTicket(this._gdTickets)
      if (AmfUtil.validarResponse(res)) {
        this._notificationService.success(NotificationConst.TITLE_SUCCESS, "Salvo com sucesso");
        this._gdTickets = []
        this.modalListagemTicketsPesquisa.hide()
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  verificarAcaoUsuario() {
    return FunctionsUtil.verificarAcaoUsuario(UsuarioAcaoConst.ALTERAR_ORDEM_PRIORIDADE_TICKET_LISTAGEM, this._usuarioAcao, this._usuario.id)
  }

  btnLimparPrioridade_clickHandler(){
    this._gdTickets.forEach(ticket => {
      ticket.ordemPrioridade = 0
    });
    this._gdTickets = [... this._gdTickets]
  }

  //----move table rows---------

  onDragStart(event: DragEvent, index: number) {
    if (!this.verificarAcaoUsuario())
      return

    this.dragStartIndex = index;
    event.dataTransfer?.setData('text/plain', String(index));
  }

  onDragOver(event: DragEvent) {
    if (!this.verificarAcaoUsuario())
      return

    event.preventDefault();
  }

  moveItem(fromIndex: number, toIndex: number) {
    if (!this.verificarAcaoUsuario())
      return

    if (fromIndex === toIndex) {
      return;
    }

    const movedItem = this._gdTickets.splice(fromIndex, 1)[0];
    this._gdTickets.splice(toIndex, 0, movedItem);

    this._gdTickets[toIndex].ordemPrioridade = toIndex + 1
    this._gdTickets.forEach((item, index) => {
      if(item.ordemPrioridade > 0)
        item.ordemPrioridade = index + 1;
    });
  }

  onDrop(event: DragEvent, index: number) {
    if (!this.verificarAcaoUsuario())
      return

    event.preventDefault();
    const draggedIndex = Number(event.dataTransfer?.getData('text/plain'));
    this.moveItem(draggedIndex, index);
  }

}
