import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { Ordprev } from 'src/app/model/sgps/ordprev';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class OrdPrevService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(OrdPrevService.name, ServiceConst.ORDPREV,new TokenCookieService(_cookieService));
   }

  listar (filtro: any[]): Promise<ResponseAmf>{
    return super.invoke('listar', [filtro]);
  }

  localizar(codord: number): Promise<ResponseAmf>{
    return super.invoke('localizar', [codord]);
  }

  salvarPrevisaoContinuacao(ordprev: Ordprev): Promise<ResponseAmf>{
    return super.invoke('salvarPrevisaoContinuacao', [ordprev]);
  }

  salvar(ordprev: Ordprev): Promise<ResponseAmf>{
    return super.invoke('salvar', [ordprev]);
  }

  excluir(ordPrev: Ordprev): Promise<ResponseAmf>{
    return super.invoke('excluir', [ordPrev]);
  }
}
