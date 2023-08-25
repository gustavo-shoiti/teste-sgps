import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class LogService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(LogService.name, ServiceConst.LOG, new TokenCookieService(_cookieService));
  }

  listar(filtro: Array<Filtro>, quantidade: number): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro, quantidade]);
  }

  gravarLog(empre: String, cpf: String, codcli: String, nome: String, motivo: String){
    return super.invoke('gravarLog', [empre, cpf, codcli, nome, motivo]);
  }
}
