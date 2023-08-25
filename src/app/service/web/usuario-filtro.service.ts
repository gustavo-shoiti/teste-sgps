import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class UsuarioFiltroService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(UsuarioFiltroService.name, ServiceConst.USUARIO_FILTRO, new TokenCookieService(_cookieService));
  }

  salvar(usuarioFiltro: UsuarioFiltro): Promise<ResponseAmf> {
    return super.invoke('salvar', [usuarioFiltro]);
  }

  listar(filtro: Array<any>): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }
}
