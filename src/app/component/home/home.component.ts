import { Component, ComponentFactoryResolver, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { AlterarTicketComponent } from 'src/app/module/desenvolvimento/alterar-ticket/alterar-ticket.component';
import { VersaoSistemaComponent } from 'src/app/module/geral/versao-sistema/versao-sistema.component';
import { OrdemServicoComponent } from 'src/app/module/ordem-servico/ordem-servico/ordem-servico.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent{
  @ViewChild('ticket', { static: true }) ticket!: AlterarTicketComponent;
  @ViewChild('versao', { static: true }) versao!: VersaoSistemaComponent;
  @ViewChild('ordemServico', { static: true }) ordemServico!: OrdemServicoComponent;

  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;
  ticketCount = 0;

  async openTicket(idCodOrd: number = 0){
    await this.ticket.abrirTicket(idCodOrd)
    await this.ticket.localizarPelaListagem(idCodOrd);

  }
  openVersao(){
    this.versao.show()
  }
  openOrdemServico(idCodOrd: number = 0, alterarOS = true, apenasVisualizar = true, atualizaCamposTela = true, situacaoGeraOutroProcedimento = false){
    this.ordemServico.buscarOrdemServico(idCodOrd.toString());
    this.ordemServico.apenasVisualizar = apenasVisualizar;
    this.ordemServico.alterarOS = alterarOS;
    this.ordemServico.atualizaCamposTela = atualizaCamposTela;
    this.ordemServico.situacaoGeraOutroProcedimento = situacaoGeraOutroProcedimento;
  }
}


