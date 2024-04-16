import { Usuario } from './../../model/web/usuario';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';
import { NotificationService } from '../shared/notification.service';
import { handleError } from 'src/app/util/errors-response.utils';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(UsuarioService.name, ServiceConst.USUARIO,new TokenCookieService(_cookieService));
  }

  salvar(usuario: Usuario, salvaPermissao = true): Promise<ResponseAmf> {
    return super.invoke('salvar', [usuario, salvaPermissao]);
  }

  listar(filtro: Filtro[], quantidadeListar?: number): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro, quantidadeListar]);
  }

  excluir(id: number): Promise<ResponseAmf> {
    return super.invoke('excluir', [id]);
  }

  localizar(id: number): Promise<ResponseAmf> {
    return super.invoke('localizar', [id]);
  }

  login(usuario: string, senha: string): Promise<ResponseAmf> {
    return super.invoke('efetuarLogin', [usuario, senha]);
  }

  recuperarSenha(email: string): Promise<ResponseAmf> {
    return super.invoke('recuperarSenha', [email]);
  }

  tecnicoTemOSEmAberto(usuario: Usuario): Promise<ResponseAmf> {
    return super.invoke('tecnicoTemOSEmAberto', [usuario]);
  }

  alterarSenha(usuario: Usuario): Promise<ResponseAmf> {
    return super.invoke('alterarSenha', [usuario]);
  }

  atualizarStatusMonitor(atulizaMonitor: String, usuarioId: number): Promise<ResponseAmf>{
    return super.invoke('atualizarStatusMonitor',[atulizaMonitor,usuarioId])
  }

  limpaEstacao(idTecnico: string): Promise<ResponseAmf>{
    return super.invoke('limpaEstacao',[idTecnico])
  }

  public async listarUsuario(filtro: Filtro[], quantidadeListar?: number): Promise<Usuario[] | null> {
    try {
      const res = await super.invoke('listar', [filtro, quantidadeListar]);
      return res.data.body as Usuario[];

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }

  public async localizarUsuario(id: number): Promise<Usuario | null> {
    let res = null;

    try {
      res = await super.invoke('localizar', [id]);      
    
    } catch (error: any) {
      handleError(error, this._notificationService);
    }

    return res.data.body;
  }

  public async salvarUsuario(usuario: Usuario, salvaPermissao = true): Promise<void> {
    try {
      super.invoke('salvar', [usuario, salvaPermissao]);
      
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

}
