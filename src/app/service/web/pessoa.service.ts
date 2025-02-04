import { Injectable } from "@angular/core";
import { CookieService } from "ngx-cookie-service";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Filtro } from "src/app/model/filtro/filtro";
import { AmfUtil } from "src/app/util/amf-util";
import { handleError } from "src/app/util/errors-response.utils";
import { NotificationService } from "../shared/notification.service";
import { Pessoa } from "src/app/model/web/pessoa";
import { NotificationConst } from "src/app/const/notification-const";

@Injectable({
  providedIn: 'root'
})
export class PessoaService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(PessoaService.name, ServiceConst.PESSOA, new TokenCookieService(_cookieService));
  }

  // public async listar(filtro: Filtro[]): Promise<Pessoa[]> {
  //   try {
  //     const res = await super.invoke('listar', [filtro]);

  //     if (!AmfUtil.validarResponse(res)) {
  //       throw Error('Ocorreu um erro ao listar as Instituições de Treinamento');
  //     }
  //     return res.data.body as Pessoa[];

  //   } catch (error: any) {
  //     handleError(error, this._notificationService);
  //   }
  //   return [];
  // }

  listar(filtros: Filtro[]){
    return super.invoke('listar',[filtros]);
  }


  public async salvar(obj: Pessoa) {
    try {
      super.invoke('salvar', [obj]);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Pessoa salva com sucesso');
    } catch (error: any) {
      handleError(error, this._notificationService);
    }
  }

  public async excluir(id: number) {
    try {
      await super.invoke('excluir', [id]);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Excluído com sucesso');

    } catch (error: any) {
      handleError(error, this._notificationService);
    }
  }

  public async localizarPessoaTreinamento(id: number): Promise<Pessoa | null> {
    try {
      const pessoa = await super.invoke('localizarPessoaTreinamento', [id]);
      return pessoa as Pessoa;

    } catch (error: any) {
      handleError(error, this._notificationService);
      return null;
    }
  }
}
