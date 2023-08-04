import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class TipoPrazoPrevisaoService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TipoPrazoPrevisaoService.name, ServiceConst.TIPO_PRAZO_PREVISAO);
  }

  localizar(filtro: Filtro[]){
    return super.invoke('localizar',[filtro])
  }
}
