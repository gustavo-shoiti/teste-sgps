import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { NotificacaoGlobo } from 'src/app/model/web/notificacao-globo';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class NotificacaoGloboService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(NotificacaoGloboService.name, ServiceConst.NOTIFICACAO_GLOBO,new TokenCookieService(_cookieService));
  }

  novaNotificacao(notificacao: NotificacaoGlobo){
    return super.invoke('novaNotificacao', [notificacao]);
  }

}
