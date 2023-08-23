import { Modatp } from './../../model/sgps/modatp';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ModatpService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(ModatpService.name, ServiceConst.MODULO,new TokenCookieService(_cookieService));

   }

  listar(filtro: Filtro[], isVinculoModuloSG = false): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro, isVinculoModuloSG]);
  }

  salvar(pProdutoModulo: Modatp) {
    return super.invoke('salvar', [pProdutoModulo]);
  }

  excluir(pProdutoModulo: Modatp) {
    return super.invoke('excluir', [pProdutoModulo]);
  }
}
