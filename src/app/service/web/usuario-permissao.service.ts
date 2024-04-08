import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Injectable } from "@angular/core";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { CookieService } from "ngx-cookie-service";
import { Filtro } from "src/app/model/filtro/filtro";
import { UsuarioPermissao } from "src/app/model/web/usuario-permissao";
import { NotificationService } from "../shared/notification.service";
import { NotificationConst } from "src/app/const/notification-const";

@Injectable({
    providedIn: 'root'
  })
  export class UsuarioPermissaoService extends AmfAbstractService<ResponseAmf> {
    

    constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
        super(UsuarioPermissaoService.name, ServiceConst.USUARIO_PERMISSAO, new TokenCookieService(_cookieService));
    }
    
    salvar(arrayUsuarios: []) {
        return super.invoke('salvar', [arrayUsuarios]);
    }

    listar(filtro: Filtro[]) {
        return super.invoke('listar', [filtro]);
    }

    public async listarPermissoes(filtro: Filtro[]): Promise<UsuarioPermissao[] | null> {
        try {
            const res = await super.invoke('listar', [filtro]);
            return res.data.body;
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
            return null;
          }
    }
  }