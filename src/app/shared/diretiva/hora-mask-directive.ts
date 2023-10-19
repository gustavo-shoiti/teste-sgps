import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHoraMask]'
})
export class HoraMaskDirective {

    constructor(private el: ElementRef) {}

    @HostListener('input', ['$event.target.value'])
    onInput(value: string) {
      if (!value) return;
  
      const inputValue = value.replace(/\D/g, '');
      if (inputValue.length <= 2) {
        this.el.nativeElement.value = inputValue;
      } else {
        const hours = inputValue.substring(0, 2);
        const minutes = inputValue.substring(2, 4);
        this.el.nativeElement.value = `${hours}:${minutes}`;
      }
    }
}