import { inject } from "@angular/core"
import { AtividadeGeralService } from "../service/web/atividade-geral.service"
import { ResponseUtils } from "../util/response-utils";
import { Filtro } from "../model/filtro/filtro";

export class TipoAgendamentoHandler {
    
    private _atividadeGeralService = inject(AtividadeGeralService);
    private _responseUtils = new ResponseUtils();

    public async listarTipoAgendamento(filtro: Filtro[]) {
        try {
            const res = await this._atividadeGeralService.listar(filtro);
            const cidades = this._responseUtils.processarResposta(res, 'nome', 'id');
            return cidades;
        } catch (error) {
            this._responseUtils.handleError(error);
            throw error;
        }
    }
}