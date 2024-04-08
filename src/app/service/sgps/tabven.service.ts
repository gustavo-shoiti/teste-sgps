import { Filtro } from './../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from '../../model/shared/response-amf';
import { ServiceConst } from '../../const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { Tabven } from 'src/app/model/web/tabven';

@Injectable({
  providedIn: 'root'
})
export class TabVenService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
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

  public async listarTecnicos(filtro: Filtro[]): Promise<Tabven[] | null> {
    try {
      const res = await super.invoke('listar', [filtro]);
      return res.data.body;
    
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }

  public async listarTecnicosAtivo(filtro: Filtro[]): Promise<Tabven[] | null> {
    try {
      const res = await super.invoke('listarAtivo', [filtro]);
      return res.data.body;
    
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }
}
