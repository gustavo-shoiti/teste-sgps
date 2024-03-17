import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Injectable } from "@angular/core";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { CookieService } from "ngx-cookie-service";
import { Filtro } from "src/app/model/filtro/filtro";

@Injectable({
    providedIn: 'root'
  })
  export class UsuarioPermissaoService extends AmfAbstractService<ResponseAmf> {
    

    constructor(_cookieService: CookieService) {
        super(UsuarioPermissaoService.name, ServiceConst.USUARIO_PERMISSAO, new TokenCookieService(_cookieService));
    }
    
    salvar(arrayUsuarios: []) {
        return super.invoke('salvar', [arrayUsuarios]);
    }

    listar(filtro: Filtro[]) {
        return super.invoke('listar', [filtro]);
    }
  }