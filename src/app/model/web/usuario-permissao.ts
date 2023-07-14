import {Permissao} from './permissao';
import {UsuarioAcessoRapido} from './usuario-acesso-rapido';

export class UsuarioPermissao {

  _explicitType: string = 'web.UsuarioPermissao';

  id: number;
  fkIdUsuario: number;
  fkIdPermissao: number;
  listar: string = 'N';
  inserir: string = 'N';
  alterar: string = 'N';
  excluir: string = 'N';
  listarOutros: string = 'N';
  alterarOutros: string = 'N';
  excluirOutros: string = 'N';
  permissao: Permissao;
  usuarioAcessoRapido: UsuarioAcessoRapido;

  constructor(id?: number,
              fkIdUsuario?: number,
              fkIdPermissao?: number,
              listar?: string,
              inserir?: string,
              alterar?: string,
              excluir?: string,
              listarOutros?: string,
              alterarOutros?: string,
              excluirOutros?: string,
              permissao?: Permissao,
              usuarioAcessoRapido?: UsuarioAcessoRapido) {
    this.id = id || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdPermissao = fkIdPermissao || 0;
    this.listar = listar || '';
    this.inserir = inserir || '';
    this.alterar = alterar || '';
    this.excluir = excluir || '';
    this.listarOutros = listarOutros || '';
    this.alterarOutros = alterarOutros || '';
    this.excluirOutros = excluirOutros || '';
    this.permissao = permissao || new Permissao();
    this.usuarioAcessoRapido = usuarioAcessoRapido || new UsuarioAcessoRapido();
  }
}
