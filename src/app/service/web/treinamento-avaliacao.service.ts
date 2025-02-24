import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { TreinamentoAvaliacao } from 'src/app/model/web/treinamentoAvaliacao';

@Injectable({
  providedIn: 'root'
})
export class TreinamentoAvaliacaoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TreinamentoAvaliacaoService.name, ServiceConst.TREINAMENTO_AVALIACAO,new TokenCookieService(_cookieService));
   }

   salvar(treinamentoAvaliacao: TreinamentoAvaliacao) {
    return super.invoke('salvar', [treinamentoAvaliacao]);
  }

  listar(idTreinamento: number) {
    return super.invoke('listar', [idTreinamento]);
  }

  localizar(treinamentoAvaliacao: TreinamentoAvaliacao) {
    return super.invoke('localizar', [treinamentoAvaliacao]);
  }
}
