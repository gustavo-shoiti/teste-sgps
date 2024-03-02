import { inject } from "@angular/core";
import { Filtro } from "../model/filtro/filtro";
import { Option } from "../model/shared/option";
import { NotificationService } from "../service/shared/notification.service";
import { UsuarioService } from "../service/web/usuario.service";
import { ResponseUtils } from "../util/response-utils";

export class UsuarioHandler {

    private _usuarioService = inject(UsuarioService)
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
}