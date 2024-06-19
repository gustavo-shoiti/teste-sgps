import { Component, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { NotificationConst } from 'src/app/const/notification-const';
import { Ticket } from 'src/app/model/trac/ticket';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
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

  carregando = false

  lblTotalPontos: string = ""
  lblTotalTicket: string = ""

  constructor(private _notificationService: NotificationService,
              private _homeComponent: HomeComponent){}

  closed(){
    this.modalListagemTicketsPesquisa.hide()
  }

  preencherGrid(arrayTickets: any[], totalPontos: string){
    if(arrayTickets.length <= 0){
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não há tickets a serem listados!")
      return;
    }
    this.modalListagemTicketsPesquisa.show()

    this._gdTickets = [... arrayTickets]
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
        if( ticket.component == produtoAtual ) {
            pontosDoProdutoAtual += Number(ticket.pontos);
        } else {
          if( produtoAtual != "" ) {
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

  verificarStatusSP2( value: string  ): String {    
    if( value && value.length >= 145 ) {
      return "OK";
    }
    return "";
  }	

  statusRowClass(status: string): string {
    return status === 'closed' ? 'closed-row' : '';
  }

  buscarTicket(row: any){
    this._homeComponent.openTicket(row.id)
    this.modalListagemTicketsPesquisa.hide()
  }
}
