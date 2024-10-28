import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CardmanagerService {
  private openCards: string[] = [];

  addCard(cardName: string) {
    this.openCards.push(cardName);
  }

  removeCard(cardName: string) {
    this.openCards = this.openCards.filter(name => name !== cardName);
  }

  getLastCard(): string | null {
    const lastCard = this.openCards.length > 0 ? this.openCards[this.openCards.length - 1] : null;
    return lastCard;
  }

  moveToLast(cardName: string) {
    this.removeCard(cardName);
    this.openCards.push(cardName);
  }
}
