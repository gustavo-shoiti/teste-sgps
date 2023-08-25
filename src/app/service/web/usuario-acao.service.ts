import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class UsuarioAcaoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(UsuarioAcaoService.name, ServiceConst.USUARIO_ACAO, new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  salvar(usuarioAcoes: Array<UsuarioAcao>, filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('salvar',[usuarioAcoes, filtro])
  }
}
