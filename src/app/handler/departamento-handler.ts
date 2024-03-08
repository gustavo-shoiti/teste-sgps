import { inject } from "@angular/core";
import { Option } from "../model/shared/option";
import { NotificationService } from "../service/shared/notification.service";
import { DepartamentoService } from "../service/web/departamento.service";
import { ResponseUtils } from "../util/response-utils";
import { Departamento } from "../model/web/departamento";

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

    public async listarDepartamentos2() {
        try {
            const res = await this._departamentoService.listar([]);
            const departamento = res.data.body.map((obj: any) => obj as Departamento);
            return departamento;


        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}