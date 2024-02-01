// import { Filtro } from "../model/filtro/filtro";
// import { Option } from "../model/shared/option";
// import { NotificationService } from "../service/shared/notification.service";
// import { UsuarioService } from "../service/web/usuario.service";
// import { ResponseUtils } from "../util/response-utils";

// export class UsuarioHandler {

//     constructor(
//         private _noficationService: NotificationService,
//         private _usuarioService: UsuarioService
//     ) { }


//     public async listarUsuarios(filtro: Filtro[], nome: string, codigo: string): Promise<Option[]> {
//         try {
//             const res = await this._usuarioService.listar(filtro);
//             const usuarios = ResponseUtils.processarResposta(res, nome, codigo);
//             return usuarios;
//         } catch (error) {
//             ResponseUtils.handleError(error, this._noficationService);
//             throw error;
//         }
//     }
// }