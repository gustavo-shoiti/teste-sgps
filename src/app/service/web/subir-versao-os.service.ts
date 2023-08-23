import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class SubirVersaoOsService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(SubirVersaoOsService.name, ServiceConst.SUBIR_VERSAO_OS,new TokenCookieService(_cookieService));
   }

  listarStatus(): Promise<ResponseAmf>{
    return super.invoke('listarStatus',[]);
  }

  listar(idOrdemServico: String): Promise<ResponseAmf>{
    return super.invoke('listar',[idOrdemServico]);
  }

  salvar(subirVersaoOs: any[], subirVersaoOSRemovidos: any[]): Promise<ResponseAmf>{
    return super.invoke('salvar',[subirVersaoOs,subirVersaoOSRemovidos])
  }
}
