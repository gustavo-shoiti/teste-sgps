import { Filtro } from '../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Departamento } from 'src/app/model/web/departamento';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { handleError } from 'src/app/util/errors-response.utils';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class DepartamentoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(DepartamentoService.name, ServiceConst.DEPARTAMENTO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  excluir(id: number) {
    return super.invoke('excluir', [id]);
  }

  salvar(departamento: Departamento) {
    return super.invoke('salvar', [departamento]);
  }


  public async listarDepartamento(): Promise<Departamento[] | null> {
    try {
      const res = await super.invoke('listar', [])
      return res.data.body
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }
}
