import { Injectable, ViewChild } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { AlterarTicketComponent } from '../module/desenvolvimento/ticket/alterar-ticket/alterar-ticket.component';
import { VersaoSistemaComponent } from '../module/geral/versao-sistema/versao-sistema.component';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private mensagemSubject = new Subject<string>();
  mensagem$: Observable<string> = this.mensagemSubject.asObservable();

  @ViewChild('ticket', { static: true }) ticket!: AlterarTicketComponent;
  @ViewChild('versao', { static: true }) versao!: VersaoSistemaComponent;

  enviarMensagem(mensagem: string) {
    this.mensagemSubject.next(mensagem);
  }

  showTicket(){
    // this.ticket.show()
  }

  showVersao(){
    // this.versao.show()
  }

}
