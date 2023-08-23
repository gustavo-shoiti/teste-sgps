import { Priorizacao } from './../../model/web/priorizacao';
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
export class PriorizacaoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(PriorizacaoService.name, ServiceConst.PRIORIZACAO,new TokenCookieService(_cookieService));
   }

  listar(filtros: Filtro[]){
    return super.invoke('listar',[filtros]);
  }

  listarNormalizado(filtros:Filtro[]){
    return super.invoke('listarNormalizado',[filtros]);
  }

  localizarNormalizado(id:Number){
    return super.invoke('localizarNormalizado',[id]);
  }

  excluir(id:Number){
    return super.invoke('excluir',[id]);
  }

  salvar(arrayPriorizacoes:Array<Priorizacao>){
    return super.invoke('salvar',[arrayPriorizacoes])
  }

  localizar(filtro: Filtro[]){
    return super.invoke('localizar',[filtro]);
  }

}
