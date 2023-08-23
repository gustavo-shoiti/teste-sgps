import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import {Filtro} from '../../model/filtro/filtro'
import { Protec } from 'src/app/model/sgps/protec';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ProtecService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ProtecService.name, ServiceConst.PROTEC,new TokenCookieService(_cookieService));
  }

  listar(filtros: Array<Filtro>) {
    return super.invoke('listar', [filtros]);
  }

  salvar(protec: Protec){
    return super.invoke('salvar', [protec]);
  }

}
