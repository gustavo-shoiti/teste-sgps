import { Cadvei } from './../../model/sgps/cadvei';
import { Modatp } from '../../model/sgps/modatp';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
@Injectable({
  providedIn: 'root'
})
export class CadveiService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(CadveiService.name, ServiceConst.CADVEI);

   }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  salvar(pCavei: Cadvei) {
    return super.invoke('salvar', [pCavei]);
  }
}
