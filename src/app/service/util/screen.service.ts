import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScreenService {

  activeScreen: string = "";

  constructor() { }

  setActiveScreen(screenName: string) {
    this.activeScreen = screenName;
  }

  getActiveScreen(): string {
    return this.activeScreen;
  }
}
