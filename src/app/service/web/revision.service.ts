import { Revision } from 'src/app/model/trac/revision';
import { Filtro } from './../../model/filtro/filtro';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class RevisionService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(RevisionService.name, ServiceConst.REVISION, new TokenCookieService(_cookieService));
   }

   localizar(revisaoOrigemRetorno: string): Promise<ResponseAmf>{
    return super.invoke('localizar',[revisaoOrigemRetorno])
   }

   validarCommitEmViradaVersao(milestone: string, ticket: string, versao: string): Promise<ResponseAmf>{
    return super.invoke('validarCommitEmViradaVersao',[milestone,ticket,versao])
   }

   listar(filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listar',[filtro])
   }

   salvar(revision:Revision): Promise<ResponseAmf>{
     return super.invoke('salvar',[revision]);
   }

}
