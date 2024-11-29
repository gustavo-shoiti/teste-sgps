import { Component, HostListener } from '@angular/core';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-novo-treinamento',
  templateUrl: './novo-treinamento.component.html',
  styleUrls: ['./novo-treinamento.component.scss']
})
export class NovoTreinamentoComponent {
  visible = false;
  treinamentoTabs = 'modulo';
  cardName: string = "novo-treinamento"

  constructor (
    private _cardManagerService: CardmanagerService
  ) {}

  open() {
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
