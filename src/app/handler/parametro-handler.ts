import { inject } from "@angular/core";
import { Filtro } from "../model/filtro/filtro";
import { NotificationService } from "../service/shared/notification.service";
import { ParametroService } from "../service/web/parametro.service";
import { ResponseUtils } from "../util/response-utils";

export class ParametroHandler {
    private _parametroService = inject(ParametroService);
    private responseUtils = new ResponseUtils();

    public async listarParametros(filtro: Filtro[]) {
        try {
          const res = await this._parametroService.listarPorDepartamento(filtro);
          const paramDepartamentos = this.responseUtils.processarResposta(res, 'nomeParametro', 'valorParametro');
          return paramDepartamentos;
        } catch (error) {
          this.responseUtils.handleError(error);
          throw error;
        }
    }
}