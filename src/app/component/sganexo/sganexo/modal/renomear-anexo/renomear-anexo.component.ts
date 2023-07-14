import { AlertService } from './../../../../../service/shared/alert.service';
import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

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
  titulo: string = '';

  formulario: FormGroup = new FormGroup({});

  callback: Function = new Function();

  constructor(private _alertService: AlertService,
              private _notificacaoService: NotificationService) {
    this.carregarForm();
  }

  carregarForm() {
    this.formulario = new FormGroup({
      nomeAntigo: new FormControl('', Validators.required),
      nomeNovo: new FormControl('', Validators.required)
    })
  }

  hide() {
    this.modalRenomearAnexo.hide();
  }

  open(row: any, nomeUtilizados: string[], serviceEntidade: string, callback: any){
    this.carregarForm();
    this.callback = callback;
    this.formulario.controls['nomeAntigo'].setValue(row.nome);
    this.nomeUtilizados = nomeUtilizados;
    this.serviceEntidade = serviceEntidade;
    this.row = row;
    this.titulo = row.nome;

    this.modalRenomearAnexo.show();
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
