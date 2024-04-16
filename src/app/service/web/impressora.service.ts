import { Impressora } from './../../model/web/impressora';
import { ResponseAmf } from "src/app/model/shared/response-amf";
import { AmfAbstractService } from "../amf.abstract.service";
import { Injectable } from "@angular/core";
import { CookieService } from "ngx-cookie-service";
import { ServiceConst } from "src/app/const/service-const";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class ImpressoraService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(ImpressoraService.name, ServiceConst.IMPRESSORA, new TokenCookieService(_cookieService));
  }

  listar() {
    return super.invoke('listar', []);
  }

  salvar(impressora: Impressora) {
    return super.invoke('salvar', [impressora]);
  }

  excluir(id: number) {
    return super.invoke('excluir', [id]);
  }


  public async listarImpressoras(): Promise<Impressora[] | null> {
    try {
      const res = await super.invoke('listar', []);
      return res.data.body;

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }
}