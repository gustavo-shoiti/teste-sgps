import {Permissao} from './permissao';

export class UsuarioAcessoRapido {

  _explicitType: string = 'web.UsuarioAcessoRapido';

  fkIdUsuario: number;
  fkIdPermissao: number;
  acessoRapidoListar: string;
  acessoRapidoCadastrar: string;
  permissao: Permissao;

  constructor(fkIdUsuario?: number,
              fkIdPermissao?: number,
              acessoRapidoListar?: string,
              acessoRapidoCadastrar?: string,
              permissao?: Permissao) {
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdPermissao = fkIdPermissao || 0;
    this.acessoRapidoListar = acessoRapidoListar || '';
    this.acessoRapidoCadastrar = acessoRapidoCadastrar || '';
    this.permissao = permissao || new Permissao();
  }
}
