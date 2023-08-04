import { Filtro } from './../../model/filtro/filtro';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})

export class OrdemServicoServiceNotificacao extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(OrdemServicoServiceNotificacao.name, ServiceConst.ORDEM_SERVICO_NOTIFICACAO);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }
}
