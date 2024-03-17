import { CookieService } from "ngx-cookie-service";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Injectable } from "@angular/core";
import { Filtro } from "src/app/model/filtro/filtro";
import { Funcao } from "src/app/model/web/funcao";

@Injectable({
    providedIn: 'root'
})
export class FuncaoService extends AmfAbstractService<ResponseAmf> {

    constructor(_cookieService: CookieService) {
        super(FuncaoService.name, ServiceConst.FUNCAO, new TokenCookieService(_cookieService));
    }

    listar(filtro: Filtro[]) {
        return super.invoke('listar', [filtro])
    }

    salvar(funcao: Funcao) {
        return super.invoke('salvar', [funcao]);
    }

    localizar(id: number) {
        return super.invoke('localizar', [id]);
    }

    excluir(id: number) {
        return super.invoke('excluir', [id]);
    }
}

