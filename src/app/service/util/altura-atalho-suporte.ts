import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AlturaAtalhoSuporte {
  get alturaAtalhoSuporte(): Boolean {
    return (window as any).alturaAtalhoSuporte;
  }

  set alturaAtalhoSuporte(value: boolean) {
    (window as any).alturaAtalhoSuporte = value;
  }
}