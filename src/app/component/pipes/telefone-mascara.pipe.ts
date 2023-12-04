import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'telefoneMascara'
})
export class TelefoneMascaraPipe implements PipeTransform {

  transform(telefone:string): string {
    if(!telefone){
      return telefone;
    }
    let telefoneMascara = "";
    let mascara8 = /(\d{2})(\d{4})(\d{4})/
    let mascara9 = /(\d{2})(\d{1})(\d{4})(\d{4})/
    telefone = telefone.replace(" ","")
    telefone.length < 11?
    telefoneMascara = telefone.replace(mascara8,"($1) $2-$3") :
    telefoneMascara = telefone.replace(mascara9,"($1) $2 $3-$4");
    return telefoneMascara;
  }

}
