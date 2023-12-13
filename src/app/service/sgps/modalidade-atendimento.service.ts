import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class ModalidadeAtendimentoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(ModalidadeAtendimentoService.name, ServiceConst.TIPATE,new TokenCookieService(_cookieService));
  }

  listar(): Promise<ResponseAmf> {
    return super.invoke('listar', []);
  }

}
