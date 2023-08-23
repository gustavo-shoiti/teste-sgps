import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import {Filtro} from '../../model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ParametroService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ParametroService.name, ServiceConst.PARAMETRO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  verificaDataUltimaAtualizacaoSenha(dataUtlAlteracaoSenha: string, nomeParametro: string ): Promise<ResponseAmf>{
    return super.invoke('verificaDataUltimaAtualizacaoSenha', [dataUtlAlteracaoSenha, nomeParametro]);
  }

}
