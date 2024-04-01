import { CookieService } from "ngx-cookie-service";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Injectable } from "@angular/core";
import { Filtro } from "src/app/model/filtro/filtro";
import { Funcao } from "src/app/model/web/funcao";
import { handleError } from "src/app/util/errors-response.utils";
import { NotificationService } from "../shared/notification.service";
import { NotificationConst } from "src/app/const/notification-const";

@Injectable({
    providedIn: 'root'
})
export class FuncaoService extends AmfAbstractService<ResponseAmf> {

    constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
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

    public async localizarFuncao(id: number) {
        try {
            const funcao = await super.invoke('localizar', [id]);
            return funcao.data.body as Funcao;
        } catch (error: any) {
            handleError(error, this._notificationService);
            return null;
          }
    }

    public async listarFuncao(filtro: Filtro[]): Promise<Funcao[] | null> {
        try {
            const res = await super.invoke('listar', [filtro]);
            return res.data.body as Funcao[];
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
            return null;
          }
    }
}

