import { Component, Input, Output } from '@angular/core';

@Component({
  selector: 'app-tabela-permissao-usuario',
  templateUrl: './tabela-permissao-usuario.component.html',
  styleUrls: ['./tabela-permissao-usuario.component.scss']
})
export class TabelaPermissaoUsuarioComponent {
  @Input() permissaoData: any[] = [];
  @Input() isCheck: boolean = false;
  @Input() isCheckAll: boolean = false;

  // @Output testeEstacao() {

  // }
}
