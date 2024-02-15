import { inject } from "@angular/core";
import { AcompanhamentoAgendamentoService } from "../service/web/acompanhamento-agendamento.service";
import { ResponseUtils } from "../util/response-utils";
import { Filtro } from "../model/filtro/filtro";
import { AmfUtil } from "../util/amf-util";

export class AcompanhamentoAgendamentoHandler {

    private _acompanhamentoAgendamentoService = inject(AcompanhamentoAgendamentoService);
    private responseUtils = new ResponseUtils();

    public async listarAcompanhamentoAgendamento(filtro: Filtro[], quantidadeRegistro?: number) {
        try {
            const res = await this._acompanhamentoAgendamentoService.listar(filtro, quantidadeRegistro);
            if (!AmfUtil.validarResponse(res)) {
                throw new Error('Responsta inválida do servidor');
            }
            const dados = res.data.body;
            return dados;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}