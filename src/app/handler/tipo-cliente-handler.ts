import { inject } from "@angular/core";
import { Option } from "../model/shared/option";
import { TipCliService } from "../service/sgps/tipcli.service";
import { ResponseUtils } from "../util/response-utils";

export class TipoClienteHandler {

    private _tipCliente = inject(TipCliService);
    private responseUtils = new ResponseUtils();

    public async listarTipoCliente(): Promise<Option[]> {
        try {
            const res = await this._tipCliente.listar([]);
            const tipoCliente = this.responseUtils.processarResposta(res, 'desctipo', 'codtipo');
            return tipoCliente;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}