import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class TipoVisitaService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TipoVisitaService.name, ServiceConst.TIPO_VISITA);
   }

  listar(tipo: Array<any>){
    return super.invoke('listar',[tipo]);
  }
}
