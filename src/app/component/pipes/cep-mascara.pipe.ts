import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cepMascara'
})
export class CepMascaraPipe implements PipeTransform {

  transform(cep:string): string {
    let cepmascara = "";
    let expressaoCep = /(\d{2})(\d{3})(\d{3})/
    cep = cep.replace(" ","")
    cep.length < 9?
    cepmascara = cep.replace(expressaoCep,"$1.$2-$3") :
    null
    return cepmascara;
  }

}
