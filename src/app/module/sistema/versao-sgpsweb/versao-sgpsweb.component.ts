import { environment } from 'src/environments/environment';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-versao-sgpsweb',
  templateUrl: './versao-sgpsweb.component.html',
  styleUrls: ['./versao-sgpsweb.component.scss']
})
export class VersaoSgpswebComponent{

  @ViewChild('modal') modal!: ModalBasicComponent;

  constructor() { }

  open() {
    this.modal.show();
  }

  onGetVersion() {
    return environment.version;
  }

  closed(){
    this.modal.hide()
  }

}
