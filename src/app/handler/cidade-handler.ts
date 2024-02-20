import { inject } from "@angular/core";
import { ResponseUtils } from "../util/response-utils";
import { CidadeService } from "../service/sgps/cidade.service";
import { Filtro } from "../model/filtro/filtro";

export class CidadeHandler {
    
    private _cidadeService = inject(CidadeService);
    private _responseUtils = new ResponseUtils();

    public async listarCidades(filtro: Filtro[]) {
        try {
            const res = await this._cidadeService.listar(filtro);
            const cidades = this._responseUtils.processarResposta(res, 'nome');
            return cidades;

        } catch (error) {
            this._responseUtils.handleError(error);
            throw error;
        }
    }
}