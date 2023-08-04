import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class ModuloService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(ModuloService.name, ServiceConst.MODULO);
  }

  listar(filtro: Array<any>){
    return super.invoke('listar',[filtro]);
  }

}
