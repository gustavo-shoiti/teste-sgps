import { Filtro } from './../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from '../../model/shared/response-amf';
import { ServiceConst } from '../../const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TabVenService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(TabVenService.name, ServiceConst.TABVEN,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  listarAtivo(filtros?: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarAtivo', [filtros]);
  }

  listarTecnicosCliente(filtro: Filtro[]) {
    return super.invoke('listarTecnicosCliente', [filtro]);
  }
}
