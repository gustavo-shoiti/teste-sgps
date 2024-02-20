import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-ordem-servico-aberto-cliente',
  templateUrl: './relatorio-ordem-servico-aberto-cliente.component.html',
  styleUrls: ['./relatorio-ordem-servico-aberto-cliente.component.scss']
})
export class RelatorioOrdemServicoAbertoClienteComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbFiltraPor = [{ value: "cadcli", label: "CADCLI" }, { value: "sgscli", label: "SGSCLI" }];
  cmbFiltraPor: string = '';
  txtCodigo: string = '';
  constructor(
    private _alertService: AlertService
  ) { }

  open() {
    this.modal.show();
    this.cmbFiltraPor = this._cmbFiltraPor[0].value;
  }

  closed() {
    this.modal.hide();
  }

  validaInputCodigo() {

    if (!this.txtCodigo) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha o campo de código");
      return false;
    }
    let codFormatado = '';
    let arrayCod = this.txtCodigo.replace(/\s/g, '').split(',');
    let lastIndex = arrayCod.length - 1;

    arrayCod.forEach((item: any, index: number) => {
      codFormatado += item;
      if (index < lastIndex) {
        codFormatado += ',';
      }
    });

    this.txtCodigo = codFormatado;
    return true;
  }

  gerarRelatorio() {
    if (!this.validaInputCodigo()) {
      return;
    }

    let parametros: string = "&produto=&modulo=&categoria=&situacao=aberta&tipoCliente=&dataDe=&dataAte=";

    if (this.cmbFiltraPor) {

      if (this.cmbFiltraPor.toString() == "cadcli") {
        parametros += "&sgscli=&cadcli=" + this.txtCodigo;

      } else {
        parametros += "&cadcli=&sgscli=" + this.txtCodigo;
      }
    }

    let link: String = `relatorio/RelatorioOrdemServicoTipoCliente.php?` + parametros;
    let urlRelatorio = environment.urlHost + link;
    window.open(urlRelatorio, "_blank");


  }

  valorPadrao(newValue: any) {
    if (!newValue) {
      this.cmbFiltraPor = this._cmbFiltraPor[0].value;
    }
  }
}
