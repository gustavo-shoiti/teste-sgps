import { Component, Input } from '@angular/core';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';

type PermissaoProperty = 'listar' | 'inserir' | 'alterar' | 'excluir' | 'listarOutros' | 'alterarOutros' | 'excluirOutros';

@Component({
  selector: 'app-tabela-permissao-usuario',
  templateUrl: './tabela-permissao-usuario.component.html',
  styleUrls: ['./tabela-permissao-usuario.component.scss']
})
export class TabelaPermissaoUsuarioComponent {
  @Input() permissaoData: UsuarioPermissao[] = [];
  isCheck: boolean  = false;
  @Input() isCheckAll: boolean = false;

  onCheckboxChange(permissao: UsuarioPermissao, propertyName: PermissaoProperty): void {
    permissao[propertyName] = permissao[propertyName] === 'N' ? 'S' : 'N';
  }

  onCheckBoxAllChange(): void {

    this.permissaoData.map(autorizacao => {
      autorizacao.listar = this.isCheckAll ? autorizacao.permissao.checkListar : 'N';
      autorizacao.alterar = this.isCheckAll ? autorizacao.permissao.checkAlterar : 'N';
      autorizacao.inserir = this.isCheckAll ? autorizacao.permissao.checkInserir : 'N';
      autorizacao.excluir = this.isCheckAll ? autorizacao.permissao.checkExcluir : 'N';
      autorizacao.listarOutros = this.isCheckAll ? autorizacao.permissao.checkListarOutros : 'N';
      autorizacao.alterarOutros = this.isCheckAll ? autorizacao.permissao.checkAlterarOutros : 'N';
      autorizacao.excluirOutros = this.isCheckAll ? autorizacao.permissao.checkExcluirOutros : 'N';
    });
  }

  checkIfAllSelected(): boolean {
    // let isCheck = false;
    // for (const autorizacao of this.permissaoData) {
    //   if (autorizacao.permissao.checkInserir == 'S' && autorizacao.inserir == 'S') {
    //     isCheck = true;

    //     if (autorizacao.permissao.checkListar == 'S' && autorizacao.listar == 'S') {
    //       isCheck = true;
    //     }
    //   }
    //   if (autorizacao.permissao.checkInserir == 'S' && autorizacao.inserir == 'S') {
    //     isCheck = true;
    //   }
    //   if (autorizacao.permissao.checkInserir == 'S' && autorizacao.inserir == 'S') {
    //     isCheck = true;
    //   }
    //   if (autorizacao.permissao.checkInserir == 'S' && autorizacao.inserir == 'S') {
    //     isCheck = true;
    //   }
    //   if (autorizacao.permissao.checkInserir == 'S' && autorizacao.inserir == 'S') {
    //     isCheck = true;
    //   }
    //   if (autorizacao.permissao.checkInserir == 'S' && autorizacao.inserir == 'S') {
    //     isCheck = true;
    //   }
    return false;
    }


    // this.permissaoData = this.permissaoData.filter(t => t.fkIdPermissao != 134)
    // console.log(this.permissaoData);
    
    // for (const autorizacao of this.permissaoData) {
    //   if (
    //     autorizacao.listar !== 'S' && autorizacao.permissao.checkListar !== 'S' ||
    //     autorizacao.alterar !== 'S'  && autorizacao.permissao.checkAlterar !== 'S' ||
    //     autorizacao.inserir !== 'S'  && autorizacao.permissao.checkInserir !== 'S' ||
    //     autorizacao.excluir !== 'S'  && autorizacao.permissao.checkExcluir !== 'S' ||
    //     autorizacao.listarOutros !== 'S'  && autorizacao.permissao.checkListarOutros !== 'S' ||
    //     autorizacao.alterarOutros !== 'S'  && autorizacao.permissao.checkAlterarOutros !== 'S' ||
    //     autorizacao.excluirOutros !== 'S'  && autorizacao.permissao.checkExcluirOutros !== 'S'
    //   ) {
    //     this.isCheckAll = false
    //     return false;
    //   }
    // }
    // this.isCheckAll = true
    // console.log(this.permissaoData);
    // return true;
  // }

  
}
