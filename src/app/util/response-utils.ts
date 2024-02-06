import { inject } from "@angular/core";
import { NotificationConst } from "../const/notification-const";
import { Option } from "../model/shared/option";
import { NotificationService } from "../service/shared/notification.service";
import { AmfUtil } from "./amf-util";

export class ResponseUtils {
    
    private _notificationService = inject(NotificationService);

    public processarResposta(res: any, nome: string = 'descricao', codigo: string = 'codigo'): Option[] {
        if (!AmfUtil.validarResponse(res)) {
          throw new Error('Responsta inválida do servidor');
        }
        
        const dados = res.data.body.DADOS || res.data.body;
        return dados.map((item: any) =>
          new Option(item[nome], item[codigo])
        );
    }

    public handleError(error: any): void {
        console.error(error);

        if (error instanceof Error) {
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
        } else {
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, 'Erro desconhecido.');
        }
    }
}
