import { Component, ComponentFactoryResolver, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { AlterarTicketComponent } from 'src/app/module/desenvolvimento/ticket/alterar-ticket/alterar-ticket.component';
import { VersaoSistemaComponent } from 'src/app/module/geral/versao-sistema/versao-sistema.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit{
  @ViewChild('ticket', { static: true }) ticket!: AlterarTicketComponent;
  @ViewChild('versao', { static: true }) versao!: VersaoSistemaComponent;

  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;
  ticketCount = 0;
  constructor(){}

  ngOnInit() {
    // this.ticket.show()
  }

  openTicket(){
    this.ticket.show() 
  }
  openVersao(){
    this.versao.show()
  }
}


