import { Filtro } from 'src/app/model/filtro/filtro';
import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ControleVisita } from 'src/app/model/web/controle-visita';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ControleVisitaService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(ControleVisitaService.name, ServiceConst.CONTROLE_VISITA, new TokenCookieService(_cookieService));
   }

  localizar(id: number){
    return super.invoke('localizar',[id]);
  }

  async listar(filtro: Filtro[]){
    return super.invoke('listar',[filtro]);
  }

  salvar(controleVista : ControleVisita, idDepartaemento: any){
    return super.invoke('salvar',[controleVista,idDepartaemento]);
  }

  listarPerguntasChecklist(){
    return super.invoke('listarPerguntasChecklist',[]);
  }

  localizarChecklistResposta(id: number){
    return super.invoke('localizarChecklistResposta',[id]);
  }
  excluir(id: number){
    return super.invoke('excluir',[id]);
  }

}
