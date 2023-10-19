import { OnInit, Component, ViewChild } from '@angular/core';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationConst } from 'src/app/const/notification-const';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { Router } from '@angular/router';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
@Component({
  selector: "app-versao-sistema",
  templateUrl: "./versao-sistema.component.html",
  styleUrls: ["./versao-sistema.component.scss"],
})

export class VersaoSistemaComponent {
  @ViewChild('modal') modal !: ModalBasicComponent;
  versao = new Array<any>;
  visible = false;

  constructor(private _projetoService: ProjetoService,
              private _notificationService: NotificationService) {}

  open(){
    this.listarVersao();
    this.modal.show()
  }

  private async listarVersao() {
    try {
      let res = await this._projetoService.listarVersaoSistema();
      if (AmfUtil.validarResponse(res)) {
        this.versao = res.data.body;
      }
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  closed() {
    this.modal.hide()

  }
}
