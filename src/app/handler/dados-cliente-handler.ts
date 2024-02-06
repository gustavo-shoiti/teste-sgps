import { inject } from "@angular/core";
import { ResponseUtils } from "../util/response-utils"
import { DadosClienteService } from "../service/sgbi/dados-cliente.service";
import { Filtro } from "../model/filtro/filtro";

export class DadosClienteHandler {

    private _dadosClienteService = inject(DadosClienteService)
    private _responseUtils = new ResponseUtils();

    public async listarUltimoLogin(filtro: Filtro[]) {
        try {
            const res = await this._dadosClienteService.listarUltimoLogin(filtro);
            return res.data.body;
        } catch (error) {
            this._responseUtils.handleError(error);
            throw error;
        }
    }
}