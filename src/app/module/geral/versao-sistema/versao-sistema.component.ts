import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardComponent } from 'src/app/shared/card/card.component';
import { SharedService } from 'src/app/shared/shared.service';

@Component({
  selector: 'app-versao-sistema',
  templateUrl: './versao-sistema.component.html',
  styleUrls: ['./versao-sistema.component.scss']
})
export class VersaoSistemaComponent implements OnInit {
  visivel = false;
  @Input() index: number = 0;
  openCard =false;
  
  @ViewChild('versao', { static: true }) versao!: CardComponent;
  

  mensagem: string = "";
  mensagemRecebida: string = "";
  private subscription: Subscription;

  constructor(private sharedService: SharedService, private home: HomeComponent) {
    this.subscription = this.sharedService.mensagem$.subscribe(mensagem => {
      this.mensagemRecebida = mensagem;
    });
    
  }

  ngOnInit() {
  //  this.show();   
  }

  enviar() {
    this.mensagem = "versao"
    this.sharedService.enviarMensagem(this.mensagem);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  hide(){
    this.versao.hide()
  }

  show(){
    this.versao.show()
  }

  open(){
    this.home.openTicket()
  }

}

