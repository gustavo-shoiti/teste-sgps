import { MotivoResultadoAlteracaoOS } from './../../model/web/motivo-resultado-alteracao-os';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class MotivoResultadoAlteracaoOSService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(MotivoResultadoAlteracaoOSService.name, ServiceConst.MOTIVO_RESULTADO_ALTERACAO_OS,new TokenCookieService(_cookieService));
  }

  localizar(codord: any): Promise<ResponseAmf> {
    return super.invoke('localizar', [codord]);
  }

  salvar(motivoResultadoAlteracaoOS: MotivoResultadoAlteracaoOS) {
    return super.invoke('salvar', [motivoResultadoAlteracaoOS,-1]);
  }

}
