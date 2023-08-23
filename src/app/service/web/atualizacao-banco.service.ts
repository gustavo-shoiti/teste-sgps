import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})


export class AtualizacaoBancoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super('AtualizacaoBancoService', ServiceConst.ATUALIZACAO_BANCO,new TokenCookieService(_cookieService));
  }

  obterEstadoAtualizacaoSistemaBanco(versao: string): Promise<ResponseAmf> {
    return super.invoke('obterEstadoAtualizacaoSistemaBanco', [versao]);

  }

}
