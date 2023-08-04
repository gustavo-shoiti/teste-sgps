import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class ListarSGPSService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(ListarSGPSService.name, ServiceConst.LISTAR_SGPS);
  }

  listar_produtos(){
    return super.invoke('listar_produtos', []);
  }

  listar_categorias(){
    return super.invoke('listar_categorias', []);
  }

  listar_situacoes(){
    return super.invoke('listar_situacoes', []);
  }

}
