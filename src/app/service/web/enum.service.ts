import { Filtro } from './../../model/filtro/filtro';
import { FiltroConst } from './../../const/filtro-const';
import { ServiceConst } from './../../const/service-const';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from './../../model/shared/response-amf';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnumService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(EnumService.name, ServiceConst.ENUM);

   }

  listar(filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listar', [filtro]);
  }




}
