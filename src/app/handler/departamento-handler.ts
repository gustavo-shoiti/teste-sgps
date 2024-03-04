import { inject } from "@angular/core";
import { Option } from "../model/shared/option";
import { NotificationService } from "../service/shared/notification.service";
import { DepartamentoService } from "../service/web/departamento.service";
import { ResponseUtils } from "../util/response-utils";

export class DepartamentoHandler {
    private _departamentoService = inject(DepartamentoService);
    private responseUtils = new ResponseUtils();

    public async listarDepartamentos(nome: string, codigo: string): Promise<Option[]> {
        try {
            const res = await this._departamentoService.listar([]);
            const departamentos = this.responseUtils.processarResposta(res, nome, codigo);
            return departamentos;

        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}