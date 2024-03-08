import { inject } from "@angular/core";
import { ResponseUtils } from "../util/response-utils";
import { EspecialidadeTecnicoService } from "../service/web/especialidade-tecnico.service";
import { Filtro } from "../model/filtro/filtro";

export class EspecialidadeTecnicoHandler {

    private _especialidadeTecnicoService = inject(EspecialidadeTecnicoService);
    private responseUtils = new ResponseUtils();

    public async listar(filtro: Filtro[]) {
        try {
            const res = await this._especialidadeTecnicoService.listar(filtro);
            const tecnicos = this.responseUtils.processarResposta(res, 'descricao', 'id');
            return tecnicos;

        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}