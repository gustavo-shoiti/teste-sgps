import { inject } from '@angular/core';
import { ResponseUtils } from '../util/response-utils';
import { TipoVisitaService } from "../service/sgps/tipo-visita.service";

export class TipoVisitaHandler {

    private _tipoVisitaService =  inject(TipoVisitaService);
    private responseUtils = new ResponseUtils();

    public async listarTipoVisitas() {
        try {
          const res = await this._tipoVisitaService.listar([]);
          const tipoVisita = this.responseUtils.processarResposta(res, 'nomeTipo', 'idTipo');
          return tipoVisita;
        } catch (error) {
          this.responseUtils.handleError(error);
          throw error;
        }
      }
}