import { Injectable } from "@angular/core";
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { CookieService } from "ngx-cookie-service";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { Filtro } from "src/app/model/filtro/filtro";

@Injectable({
    providedIn: 'root'
})
export class DadosClienteService extends AmfAbstractService<ResponseAmf> {

    constructor(_cookieService: CookieService) {
        super(DadosClienteService.name, ServiceConst.DADOS_CLIENTE, new TokenCookieService(_cookieService))
    }

    listar(filtro: Filtro[]) {
        return super.invoke('listar', [filtro]);
    }

    listarDetalhe(filtro: Filtro[]) {
        return super.invoke('listarDetalhe', [filtro]);
    }

    listarUltimoLogin(filtro: Filtro[], maximo: number = 100) {
        return super.invoke('listarUltimoLogin', [filtro, maximo])
    }

    listarUsuarioSGBI() {
        return super.invoke('listarUsuarioSGBI', []);
    }
}