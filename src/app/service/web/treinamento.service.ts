import { Treinamento } from 'src/app/model/web/treinamento';
import { Filtro } from './../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TreinamentoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TreinamentoService.name, ServiceConst.TREINAMENTO,new TokenCookieService(_cookieService));
   }

   listar(filtros: Filtro[], qtdregistros: number = 100){
    return super.invoke('listar',[filtros, qtdregistros])
   }

   excluir(id: number) {
    return super.invoke('excluir',[id])
   }

   salvar(treinamento: Treinamento) {
    if (treinamento.id == 0 ) {
      return super.invoke('inserir', [treinamento]);
    } else {
      return super.invoke('alterar', [treinamento]);
    }
  }
}
