import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-listagem-acessos-rapidos',
  templateUrl: './listagem-acessos-rapidos.component.html',
  styleUrls: ['./listagem-acessos-rapidos.component.scss']
})
export class ListagemAcessosRapidosComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  public open() {
    this.modal.show();
  }

  public closed() {
    this.modal.hide();
  }


}
