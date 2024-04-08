import { Filtro } from '../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from '../../model/shared/response-amf';
import { ServiceConst } from '../../const/service-const';
import { Estacao } from 'src/app/model/web/estacao';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class EstacaoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(EstacaoService.name, ServiceConst.ESTACAO, new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  excluir(id: number) {
    return super.invoke('excluir', [id]);
  }

  salvar(funcao: Estacao) {
    return super.invoke('salvar', [funcao]);
  }

  localizar(estacao: number) {
    return super.invoke('localizar', [estacao]);
  }


  public async listarEstacao(filtro: Filtro[]) {
    try {
      const res = await super.invoke('listar', [filtro]);
      return res.data.body;
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }
}
