import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cpfMascara'
})
export class CpfMascaraPipe implements PipeTransform {

  transform(cpf:string): string {
    if(!cpf){
      return cpf;
    }
    let cpfmascara = "";
    let mascara11 = /(\d{3})(\d{3})(\d{3})(\d{2})/
    let mascara14 = /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/
    cpf = cpf.replace(" ","")
    cpf.length > 11?
    cpfmascara = cpf.replace(mascara14,"$1.$2.$3/$4-$5"):
    cpfmascara = cpf.replace(mascara11,"$1.$2.$3-$4");
    return cpfmascara;
  }

}
