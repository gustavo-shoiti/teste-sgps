import { Filtro } from './../../model/filtro/filtro';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from './../amf.abstract.service';
import { Sala } from './../../model/web/sala';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { handleError } from 'src/app/util/errors-response.utils';

@Injectable({
  providedIn: 'root'
})
export class SalaService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(SalaService.name, ServiceConst.SALA, new TokenCookieService(_cookieService));
  }

  salvar(obj: Sala) {
    try {
      super.invoke('salvar', [obj]);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Local salvo com sucesso');
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listar(filtro: Filtro[]): Promise<Sala[]> {
    try {
      const res = await super.invoke('listar', [filtro]);

      if (!AmfUtil.validarResponse(res)) {
        throw Error('Ocorreu um erro ao listar os locais de Treinamento');
      }

      return res.data.body as Sala[];

    } catch (error: any) {
      handleError(error, this._notificationService);
    }
    return[]
  }

  async excluir(id: number) {
    try {
      await super.invoke('excluir', [id]);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Excluído com sucesso')

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }
}
