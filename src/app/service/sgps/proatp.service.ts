import { Proatp } from './../../model/sgps/proatp';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ProatpService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ProatpService.name, ServiceConst.PROATP,new TokenCookieService(_cookieService));
  }

  salvar(produto: Proatp) {
    return super.invoke('salvar',[produto]);
  }

  excluir(produto: Proatp) {
    return super.invoke('excluir',[produto]);
  }

  listar(filtros: Array<Filtro>, produtoEmpresaParceira?: any) {
    return super.invoke('listar', [filtros, produtoEmpresaParceira]);
  }
}
