import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { PesquisaMotivoInativacao } from 'src/app/model/web/pesquisa-motivo-inativacao';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class PesquisaMotivoInativacaoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(PesquisaMotivoInativacaoService.name, ServiceConst.PESQUISA_MOTIVO_INATIVACAO,new TokenCookieService(_cookieService));
   }

  salvarMotivo(motivo: String){
    return super.invoke('salvarMotivo',[motivo])
  }

  listarMotivo(){
    return super.invoke('listarMotivo',[])
  }

  localizar(id: number){
    return super.invoke('localizar',[id])
  }

  salvarPesquisa(pesquisaMotivoInativacaoo: PesquisaMotivoInativacao){
    return super.invoke('salvarPesquisa',[pesquisaMotivoInativacaoo])
  }
}
