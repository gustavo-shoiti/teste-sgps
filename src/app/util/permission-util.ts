import {UsuarioPermissao} from '../model/web/usuario-permissao';

export class PermissionUtil {

  static hasPermission(usuarioPermissaos: UsuarioPermissao[], rotina: string, item: string): boolean {
    return !!usuarioPermissaos.find(permission => permission.permissao.rotina == rotina && permission[item as keyof UsuarioPermissao] == 'S');
  }

}
