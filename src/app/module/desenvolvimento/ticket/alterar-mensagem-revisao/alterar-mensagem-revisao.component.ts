import { RevisionService } from './../../../../service/web/revision.service';
import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { Revision } from 'src/app/model/trac/revision';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-alterar-mensagem-revisao',
  templateUrl: './alterar-mensagem-revisao.component.html',
  styleUrls: ['./alterar-mensagem-revisao.component.scss']
})
export class AlterarMensagemRevisaoComponent {

  @ViewChild('modal') modal !: ModalBasicComponent; //Chama o modal padrão
  textRevisao: string = '';
  revisao: Revision = new Revision();
  btnSalvar: boolean = true;
  textComentario: string = '';

  constructor(
    private _revisionService: RevisionService,
    private _notification: NotificationService
  ) {}

  open() {
    this.modal.show();
  }

  closed() {
    this.modal.hide();
    this.textRevisao = '';
    this.revisao = new Revision();
    this.textComentario = '';
  }

  async localizar() {
    this.textRevisao.toUpperCase();
    
    if (this.textRevisao == "") {
      this._notification.warning(AlertConst.TITLE_ATENCAO, "Informe uma revisão");
      this.revisao = new Revision();
      return;
    }

    try {
      let res = await this._revisionService.localizar(this.textRevisao);

      if (!AmfUtil.validarResponse(res)) {
        this._notification.warning(AlertConst.TITLE_DEFAULT, "Não foi encontrado a revisão informada");
        this.revisao = new Revision();
        return;
      }
      
      // this.revisao = Object.assign(new Revision(), res.data.body);
      console.log('localizar',res.data.body);

      this.revisao = res.data.body;
      this.btnSalvar = false;
      this.textComentario = this.revisao.message;
      
    } catch (Error: any) {
      console.error(Error);
      this._notification.error(AlertConst.TITLE_DEFAULT, Error.message);
    } 

  }

  async salvar() {
    if (!this.revisao.time) {
      return;
    }
    this.revisao.message = this.textComentario;
    
    try { 
      console.log('salvar',this.revisao);

      await this._revisionService.salvar(this.revisao);
    
    } catch (error: any) {
      console.error(error);
      this._notification.error(AlertConst.TITLE_DEFAULT, error.message);
    } finally {
      this.closed();
    }
  }

}
