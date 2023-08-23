import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TipCliService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(TipCliService.name, ServiceConst.TIPCLI,new TokenCookieService(_cookieService));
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
