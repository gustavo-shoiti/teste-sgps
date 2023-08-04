import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';

@Injectable({
  providedIn: 'root'
})
export class TipCliService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(TipCliService.name, ServiceConst.TIPCLI);
  }

  listarParceiro(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarComCliente', [filtro]);
  }

  listarTipoCliente(): Promise<ResponseAmf> {
    return super.invoke('listarTipoCliente', []);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listar', [filtro]);
  }
}
