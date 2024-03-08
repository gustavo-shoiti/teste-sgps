import { Impressora } from './../../model/web/impressora';
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Injectable } from "@angular/core";
import { CookieService } from "ngx-cookie-service";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";

@Injectable({
    providedIn: 'root'
  })
  export class ImpressoraService extends AmfAbstractService<ResponseAmf> {
  
    constructor(_cookieService: CookieService) {
      super(ImpressoraService.name, ServiceConst.IMPRESSORA,new TokenCookieService(_cookieService));
    }

    listar() {
      return super.invoke('listar', []);
    }

    salvar(impressora: Impressora) {
      return super.invoke('salvar', [impressora]);
    }

    excluir(id: number) {
      return super.invoke('excluir', [id]);
    }
}