import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TabUfService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(TabUfService.name, ServiceConst.TABUF,new TokenCookieService(_cookieService));
  }

  listar(): Promise<ResponseAmf> {
    return super.invoke('listar', []);
  }

}
