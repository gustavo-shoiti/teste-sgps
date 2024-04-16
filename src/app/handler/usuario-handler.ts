import { inject } from "@angular/core";
import { Filtro } from "../model/filtro/filtro";
import { Option } from "../model/shared/option";
import { UsuarioService } from "../service/web/usuario.service";
import { ResponseUtils } from "../util/response-utils";
import { Usuario } from "../model/web/usuario";
import { NotificationService } from "../service/shared/notification.service";
import { NotificationConst } from "../const/notification-const";
import { AlertService } from "../service/shared/alert.service";
import { AlertConst } from "../const/alert-const";

export class UsuarioHandler {

    private _usuarioService: UsuarioService = inject(UsuarioService);
    private _alertService: AlertService = inject(AlertService)
    private responseUtils = new ResponseUtils();

    public async listarUsuarios(filtro: Filtro[], nome: string, codigo: string): Promise<Option[]> {
        try {
            const res = await this._usuarioService.listar(filtro);
            const usuarios = this.responseUtils.processarResposta(res, nome, codigo);
            return usuarios;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

    public async localizarUsuario(id: number) {
        try {
            const res = await this._usuarioService.localizar(id);
            return res.data.body;
            
            return res.data.body;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

    public async salvarUsuario(usuario: Usuario) {
        try {
            const res = await this._usuarioService.tecnicoTemOSEmAberto(usuario);
            
            if (res.data.body == 'S') {
                this._alertService.message(NotificationConst.TITLE_DEFAULT, "Não é permitido inativar o usuário, pois tem ordens de serviço em seu nome!");
                return;
            }

            await this._usuarioService.salvar(usuario);
            this._alertService.message(NotificationConst.TITLE_SUCCESS, "Usuário salvo com sucesso");
            return true;
        } catch (error: any) {
            this._alertService.message(AlertConst.TITLE_DEFAULT, error.message);
        }
    }
}