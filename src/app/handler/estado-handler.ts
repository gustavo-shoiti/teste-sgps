import { inject } from "@angular/core";
import { ResponseUtils } from "../util/response-utils";
import { EstadoService } from "../service/sgps/estado.service";

export class EstadoHandler {

    private _estadoService = inject(EstadoService);
    private responseUtils = new ResponseUtils();

    public async listarEstados(label: string, value: string) {
        try {
            const res = await this._estadoService.listar([]);
            const estados = this.responseUtils.processarResposta(res, label, value);
            return estados;

        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }   
}