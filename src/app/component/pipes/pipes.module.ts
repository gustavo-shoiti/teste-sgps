import { TelefoneMascaraPipe } from './telefone-mascara.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CpfMascaraPipe } from './cpf-mascara.pipe';
import { CepMascaraPipe } from './cep-mascara.pipe';
import { OnlyNumberDirective } from 'src/app/shared/diretiva/only-number.directive';

@NgModule({
  declarations: [
    CepMascaraPipe,
    CpfMascaraPipe,
    TelefoneMascaraPipe,
    OnlyNumberDirective
  ],
  imports: [
    CommonModule
  ],
  exports:[
    CepMascaraPipe,
    CpfMascaraPipe,
    TelefoneMascaraPipe,
    OnlyNumberDirective
  ]
})
export class PipesModule { }
