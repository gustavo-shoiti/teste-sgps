import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { TicketCustom } from 'src/app/model/trac/ticket-custom';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { TicketCustomService } from 'src/app/service/web/ticket-custom.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-tela-cadastro-release-notes',
  templateUrl: './tela-cadastro-release-notes.component.html',
  styleUrls: ['./tela-cadastro-release-notes.component.scss']
})
export class TelaCadastroReleaseNotesComponent implements OnInit {

  @ViewChild('modal') modal!: ModalBasicComponent;

  releaseNotes = new TicketCustom;
  txtReleaseNotes: String = "";

  constructor(private _notificacaoService: NotificationService,
    private _ticketCustomService: TicketCustomService,
    private _alertService: AlertService) { }

  ngOnInit() {
  }

  open() {
    this.modal.show();
  }

  async localizarReleaseNotes(ticket: String) {
    this.releaseNotes.ticket = Number(ticket);
    this.releaseNotes.name = "releasenotes";

    try {
      let res = await this._ticketCustomService.localizar(this.releaseNotes);

      if (AmfUtil.validarResponse(res)) {
        this.releaseNotes = Object.assign(new TicketCustom(), res.data.body);
        this.txtReleaseNotes = this.releaseNotes.value;
      } else {
        this.txtReleaseNotes = "";
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  async salvar() {
    if (this.txtReleaseNotes == "") {
      this._alertService.message(NotificationConst.TITLE_ATENCAO, "Por favor, preencha o Release Note!");
      return;
    }

    let aReleaseNotes = new Array();

    this.releaseNotes.name = "releasenotes";
    this.releaseNotes.value = this.txtReleaseNotes;

    aReleaseNotes.push(this.releaseNotes);

    try {
      await this._ticketCustomService.salvar(aReleaseNotes);
      this.modal.hide();

    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }
}
