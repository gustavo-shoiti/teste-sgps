import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardComponent } from 'src/app/shared/card/card.component';
import { SharedService } from 'src/app/shared/shared.service';

@Component({
  selector: 'app-versao-sistema',
  templateUrl: './versao-sistema.component.html',
  styleUrls: ['./versao-sistema.component.scss']
})
export class VersaoSistemaComponent {
  visivel = false;
  @Input() index: number = 0;
  openCard =false;
  idTela = 0;


  @ViewChild('versao', { static: false }) versao!: CardComponent;

  mensagem: string = "";
  mensagemRecebida: string = "";

  constructor(private sharedService: SharedService, private home: HomeComponent) {
  }

  enviar() {
    this.mensagem = "versao"
    this.sharedService.enviarMensagem(this.mensagem);
  }

  hide(){
    this.visivel = false;
  }

  show(){
    this.visivel= true
  }

  open(){
    // this.home.openTicket()
  }

}

