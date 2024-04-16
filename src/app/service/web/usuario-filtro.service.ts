import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { AmfAbstractService } from '../amf.abstract.service';
import { Usuario } from 'src/app/model/web/usuario';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class UsuarioFiltroService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(UsuarioFiltroService.name, ServiceConst.USUARIO_FILTRO, new TokenCookieService(_cookieService));
  }

  salvar(usuarioFiltro: UsuarioFiltro): Promise<ResponseAmf> {
    return super.invoke('salvar', [usuarioFiltro]);
  }

  listar(filtro: Array<any>): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  public async listarUsuariosFiltrados(filtro: Filtro[]) {
    try {

      const res = await super.invoke('listar', [filtro])
      // console.log('Listar: ', res);
      return res;

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }

  public async salvarUsuariosFiltrados(filtroUsuario: UsuarioFiltro) {
    try {

      const res = await super.invoke('salvar', [filtroUsuario])
      return res;

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  
  }

}
