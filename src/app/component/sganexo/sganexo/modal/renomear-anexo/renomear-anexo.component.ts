import { AlertService } from './../../../../../service/shared/alert.service';
import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-renomear-anexo',
  templateUrl: './renomear-anexo.component.html',
  styleUrls: ['./renomear-anexo.component.scss']
})
export class RenomearAnexoComponent {

  @ViewChild('modalRenomearAnexo') modalRenomearAnexo!: ModalBasicComponent;

  nomeUtilizados = new Array();
  serviceEntidade: any;
  row: any;
  titulo: string = "";

  formulario!: FormGroup;

  callback!: Function;

  constructor(private _alertService: AlertService,
              private _notificacaoService: NotificationService,
              private _cardManagerService: CardmanagerService) {
    this.carregarForm();
  }

  carregarForm() {
    this.formulario = new FormGroup({
      nomeAntigo: new FormControl('', Validators.required),
      nomeNovo: new FormControl('', Validators.required)
    })
  }

  onClose() {
    this.modalRenomearAnexo.hide();
    this._cardManagerService.removeCard("modalRenomearAnexo")
  }

  open(row: any, nomeUtilizados: any[], serviceEntidade: any, callback: Function){
    this.carregarForm();
    this.callback = callback;
    this.formulario.controls['nomeAntigo'].setValue(row.nome);
    this.nomeUtilizados = nomeUtilizados;
    this.serviceEntidade = serviceEntidade;
    this.row = row;
    this.titulo = row.nome;

    this.modalRenomearAnexo.show();
    this._cardManagerService.addCard("modalRenomearAnexo")
  }

  async salvar() {
    if (this.formulario.controls['nomeNovo'].value != '') {

      if ((this.nomeUtilizados.indexOf(this.formulario.controls['nomeNovo'].value)) != -1) {
        await this._alertService.message("Atenção", "O nome já está sendo utilizado. Por favor utilize outro.");
        return;
      }

      try {
        if(this.row.id != '0'){
          await this.serviceEntidade.renomear(this.row.id, this.formulario.controls['nomeNovo'].value);
        }

        this.callback(this.formulario.controls['nomeNovo'].value);
      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

}
