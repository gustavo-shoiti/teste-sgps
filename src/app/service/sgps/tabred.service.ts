import { Filtro } from '../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from '../../model/shared/response-amf';
import { ServiceConst } from '../../const/service-const';

@Injectable({
  providedIn: 'root'
})
export class TabredService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(TabredService.name, ServiceConst.TABRED);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

}
