import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import {Filtro} from '../../model/filtro/filtro'
import { Protec } from 'src/app/model/sgps/protec';

@Injectable({
  providedIn: 'root'
})
export class ProtecService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(ProtecService.name, ServiceConst.PROTEC);
  }

  listar(filtros: Array<Filtro>) {
    return super.invoke('listar', [filtros]);
  }

  salvar(protec: Protec){
    return super.invoke('salvar', [protec]);
  }

}
