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
export class ProdutoSGService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ProdutoSGService.name, ServiceConst.PRODUTOSG,new TokenCookieService(_cookieService));
  }

  listar(cnpj: string): Promise<ResponseAmf> {
    return super.invoke('listar', [cnpj]);
  }

  localizar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('localizar', [filtro]);
  }

}
