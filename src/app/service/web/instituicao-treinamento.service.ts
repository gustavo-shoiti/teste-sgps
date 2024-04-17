import { Injectable } from "@angular/core";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { AmfAbstractService } from "../amf.abstract.service";
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { ServiceConst } from "src/app/const/service-const";
import { CookieService } from "ngx-cookie-service";
import { Filtro } from "src/app/model/filtro/filtro";
import { NotificationService } from "../shared/notification.service";
import { handleError } from "src/app/util/errors-response.utils";
import { AmfUtil } from "src/app/util/amf-util";
import { InstituicaoTreinamento } from "src/app/model/web/instituicao-treinamento";
import { NotificationConst } from "src/app/const/notification-const";

@Injectable({
  providedIn: 'root'
})
export class InstituicaoTreinamentoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(InstituicaoTreinamentoService.name, ServiceConst.INSTITUICAO_TREINAMENTO, new TokenCookieService(_cookieService));
  }

  async listar(filtro: Filtro[]): Promise<InstituicaoTreinamento[]> {
    try {
      const res = await super.invoke('listar', [filtro]);

      if (!AmfUtil.validarResponse(res)) {
        throw Error('Ocorreu um erro ao listar as Instituições de Treinamento');
      }

      return res.data.body as InstituicaoTreinamento[];

    } catch (error: any) {
      handleError(error, this._notificationService);
    }
    return [];
  }

  async excluir(id: number) {
    try {
      await super.invoke('excluir', [id]);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Excluído com sucesso');

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async salvar(obj: InstituicaoTreinamento) {
    try {
      super.invoke('salvar', [obj]);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Instituição salva com sucesso');
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }
}