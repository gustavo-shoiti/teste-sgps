import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { NotificacaoGlobo } from 'src/app/model/web/notificacao-globo';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class NotificacaoGloboService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(NotificacaoGloboService.name, ServiceConst.NOTIFICACAO_GLOBO);
  }

  novaNotificacao(notificacao: NotificacaoGlobo){
    return super.invoke('novaNotificacao', [notificacao]);
  }

}
