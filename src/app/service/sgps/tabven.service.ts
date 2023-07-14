import { Filtro } from './../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from '../../model/shared/response-amf';
import { ServiceConst } from '../../const/service-const';

@Injectable({
  providedIn: 'root'
})
export class TabVenService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(TabVenService.name, ServiceConst.TABVEN);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  listarAtivo(filtros?: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarAtivo', [filtros]);
  }

}
