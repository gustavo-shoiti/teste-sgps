import { inject } from "@angular/core"
import { UsuarioPermissaoService } from "../service/web/usuario-permissao.service"
import { Filtro } from "../model/filtro/filtro";
import { ResponseUtils } from "../util/response-utils";
import { Permissao } from "../model/web/permissao";

export class UsuarioPermissaoHandler {

    private usuarioPermissaoService = inject(UsuarioPermissaoService);
    private responseUtils = new ResponseUtils();

    public async listarRotinas(filtro: Filtro[]): Promise<Permissao[]> {
        
        try {
            const rotina = await this.usuarioPermissaoService.listar(filtro);
            const permissoes = rotina.data.body.map((data: any) => data.permissao as Permissao);
            return permissoes;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}