import { Component, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DadosClienteHandler } from 'src/app/handler/dados-cliente-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';


@Component({
  selector: 'app-relatorio-sgbi-ultimo-login',
  templateUrl: './relatorio-sgbi-ultimo-login.component.html',
  styleUrls: ['./relatorio-sgbi-ultimo-login.component.scss']
})
export class RelatorioSgbiUltimoLoginComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;
  _gdDados = new Array();
  txtCliente: string = '';
  isLoading = true;
  private dadosClientesHandler = new DadosClienteHandler();
  open() {
    this.modal.show();
    this.listar();
  }

  closed() {
    this.modal.hide();
  }

  private async listar() {

    const filtro = new Array();
    if (this.txtCliente) {
      filtro.push(new Filtro(FiltroConst.DADOS_CLIENTE_CLIENTE, this.txtCliente))
    }
    this._gdDados = await this.dadosClientesHandler.listarUltimoLogin(filtro);
    this.isLoading = false;
  }

  public listar_keyDown() {
    console.log('aaaa')
    this.isLoading = true;
    this.listar();
  }

}
