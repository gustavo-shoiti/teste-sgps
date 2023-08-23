import { Component, OnInit, ViewChild } from '@angular/core';
import { Usuario } from 'src/app/model/web/usuario';
import { TicketPontoAlteradoServiceService } from 'src/app/service/web/ticket-ponto-alterado-service.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-modal-motivo-ponto-alterado',
  templateUrl: './modal-motivo-ponto-alterado.component.html',
  styleUrls: ['./modal-motivo-ponto-alterado.component.scss']
})
export class ModalMotivoPontoAlteradoComponent implements OnInit {

  @ViewChild('modalMotivoPontoAlterado') modalMotivoPontoAlterado!: ModalBasicComponent;
  numeroOS: number = 0;
  _ticketPontoAlterado: any[] = [];
  _arrayAntigo: any[] = [];
  usuario: Usuario = new Usuario;
  motivoAlteracao: string = "";

  constructor(private _ticketPontoAlteradoService: TicketPontoAlteradoServiceService) { }

  ngOnInit() {
  }

  preencherGridComDadosPontoAlterado( idTicket: number){
    this.numeroOS = idTicket;
    this.listarTicketPontoAlterado(idTicket);
    this.modalMotivoPontoAlterado.show();
  }

  async listarTicketPontoAlterado(idTicket: number) {

    let res = await this._ticketPontoAlteradoService.listar(idTicket);
    this._ticketPontoAlterado = Object.assign(new Array(), res.data.body);
    this._arrayAntigo = this._ticketPontoAlterado;
  }

  alterarMotivo(posicao: number, motivo: any){
    this._ticketPontoAlterado[posicao].motivo = motivo;
  }

  async salvar(){
    for (let i = 0; i < this._ticketPontoAlterado.length; i++) {
      if (this._arrayAntigo[i].fkIdUsuario == this._ticketPontoAlterado[i].fkIdUsuario) {
        if (this._arrayAntigo[i].motivo != this._ticketPontoAlterado[i].motivo ) {
          this._ticketPontoAlterado[i].fkIdUsuario = this.usuario.id;
        }
      }

    }
    await this._ticketPontoAlteradoService.alterarDescricaoMotivo(this._ticketPontoAlterado);
    this.modalMotivoPontoAlterado.hide();
  }

  formatarData(data: string){
    let date = new Date(data);
    return (date.getDate() <= 9 ? "0" + date.getDate(): date.getDate()) + "/" + ((date.getMonth() + 1) <= 9 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "/" + date.getFullYear();
  }

}
