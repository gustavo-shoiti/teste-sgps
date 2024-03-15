import { Component } from '@angular/core';

@Component({
  selector: 'app-novo-treinamento',
  templateUrl: './novo-treinamento.component.html',
  styleUrls: ['./novo-treinamento.component.scss']
})
export class NovoTreinamentoComponent {
  visible = false;
  treinamentoTabs = 'modulo';

  open() {
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }
}
