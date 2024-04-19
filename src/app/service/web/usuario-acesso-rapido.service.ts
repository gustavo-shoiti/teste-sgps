import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Usuario } from 'src/app/model/web/usuario';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { UsuarioAcessoRapido } from 'src/app/model/web/usuario-acesso-rapido';
import { Permissao } from 'src/app/model/web/permissao';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';

@Injectable({
    providedIn: 'root'
})
export class UsuarioAcessoRapidoService extends AmfAbstractService<ResponseAmf> {

    constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
        super(UsuarioAcessoRapidoService.name, ServiceConst.USUARIO_ACESSO_RAPIDO, new TokenCookieService(_cookieService));
    }

    public async listar(filtro: Filtro[]): Promise<UsuarioAcessoRapido[] | null> {
        try {
            const res = await super.invoke('listar', [filtro]);    
            return res.data.body;

        } catch (error: any) {
            console.error(error)
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
            return null;
        }
    }

    public async salvar(usuarioAcessoRapido: any, usuario: Usuario): Promise<UsuarioPermissao[] | null> {
        
        try {
            const res = await super.invoke('salvar', [usuarioAcessoRapido, usuario]);
            return res.data.body;   
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
            return null;
        }
    }

}
