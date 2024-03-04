import { inject } from "@angular/core";
import { FuncaoService } from "../service/web/funcao.service";
import { ResponseUtils } from "../util/response-utils";
import { Filtro } from "../model/filtro/filtro";

export class FuncaoHandler {

    private _funcaoService = inject(FuncaoService);
    private responseUtils = new ResponseUtils();

    public async listarFuncoes(filtro: Filtro[]) {
        try {
            const res = await this._funcaoService.listar(filtro);
            const funcoes = this.responseUtils.processarResposta(res, 'nome', 'id');
            return funcoes;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}