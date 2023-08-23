import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { DetalheAtendimentoOS } from 'src/app/model/web/detalhe-atendimento-os';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class DetalheAtendimentoOSService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(DetalheAtendimentoOSService.name, ServiceConst.DETALHE_ATENDIMENTO_OS,new TokenCookieService(_cookieService));
  }

  localizar(ticket: string): Promise<ResponseAmf> {
    return super.invoke('localizar', [ticket]);
  }

  salvar(detalheAtendimentoOS: DetalheAtendimentoOS): Promise<ResponseAmf> {
    return super.invoke('dalvar', [detalheAtendimentoOS]);
  }

  congelar(detalheAtendimentoOS: DetalheAtendimentoOS): Promise<ResponseAmf> {
    return super.invoke('congelar', [detalheAtendimentoOS]);

  }
}
