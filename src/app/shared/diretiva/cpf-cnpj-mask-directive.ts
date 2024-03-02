import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCpfCnpjMask]'
})
export class CpfCnpjMaskDirective {

  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event']) onInputChange(event: any) {
    const inputValue: string = event.target.value;
    let formattedValue = this.formatCpfCnpj(inputValue);
    formattedValue = formattedValue.slice(0, 18);
    this.el.nativeElement.value = formattedValue;
  }

  formatCpfCnpj(value: string): string {
    // Remove caracteres não numéricos
    const cleanedValue = value.replace(/\D/g, '');
    // Verifica se é CPF ou CNPJ para aplicar a máscara adequada
    if (cleanedValue.length <= 11) {
      // Formata CPF (ex: 123.456.789-01)
      return cleanedValue.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    } else {
      // Formata CNPJ (ex: 12.345.678/0001-90)
      return cleanedValue.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
  }
}
