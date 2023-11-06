import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuditoriaService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AuditoriaService.name, ServiceConst.AUDITORIA, new TokenCookieService(_cookieService));
  }

  localizarPeloUsuario(id: number) {
    return super.invoke('localizarPeloUsuario', [id]);
  }

  salvar(arrayAuditoria: any[]) {
    return super.invoke('salvar', [arrayAuditoria]);
  }
}
