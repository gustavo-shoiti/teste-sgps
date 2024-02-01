// import { ResponseUtils } from '../util/response-utils';
// import { TipoVisitaService } from "../service/sgps/tipo-visita.service";
// import { NotificationService } from '../service/shared/notification.service';

// export class TipoVisita {

//     constructor(
//         private _tipoVisitaService: TipoVisitaService,
//         private _notificationService: NotificationService
//     ) {}

//     public async listarTipoVisitas() {
//         try {
//           const res = await this._tipoVisitaService.listar([]);
//           const tipoVisita = ResponseUtils.processarResposta(res, 'nomeTipo', 'idTipo');
//           return tipoVisita;
//         } catch (error) {
//           ResponseUtils.handleError(error, this._notificationService);
//           throw error;
//         }
//       }
// }