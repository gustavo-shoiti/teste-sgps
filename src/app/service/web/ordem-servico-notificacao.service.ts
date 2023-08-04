import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from '../../const/service-const';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';

@Injectable({
  providedIn: 'root'
})
export class OrdemServicoNotificacaoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(OrdemServicoNotificacaoService.name, ServiceConst.ORDEM_SERVICO_NOTIFICACAO);
  }

  salvar(ordemServicoNotificacao: any[], filtro: any[]): Promise<ResponseAmf>{   
    return super.invoke('salvar',[ordemServicoNotificacao, filtro])
  }

}
