// import { inject } from "@angular/core";
// import { Filtro } from "../model/filtro/filtro";
// import { NotificationService } from "../service/shared/notification.service";
// import { ParametroService } from "../service/web/parametro.service";
// import { ResponseUtils } from "../util/response-utils";

// export class ParametroHandler {
//     private _parametroService = inject(ParametroService);
//     private _notificationService = inject(NotificationService);

//     public async listarParametros(filtro: Filtro[]) {
//         try {
//           const res = await this._parametroService.listarPorDepartamento(filtro);
//           const paramDepartamentos = ResponseUtils.processarResposta(res, 'nomeParametro', 'valorParametro');
//           return paramDepartamentos;
//         } catch (error) {
//           ResponseUtils.handleError(error, this._notificationService);
//           throw error;
//         }
//     }
// }