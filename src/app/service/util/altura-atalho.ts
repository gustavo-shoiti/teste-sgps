import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AlturaAtalho {
  get alturaAtalho(): Boolean {
    return (window as any).alturaAtalho;
  }

  set alturaAtalho(value: boolean) {
    (window as any).alturaAtalho = value;
  }
}