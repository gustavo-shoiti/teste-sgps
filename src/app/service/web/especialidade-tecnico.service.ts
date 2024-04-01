import { Filtro } from './../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { EspecialidadeTecnico } from 'src/app/model/web/especialidade-tecnico';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class EspecialidadeTecnicoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
    super(EspecialidadeTecnicoService.name, ServiceConst.ESPECIALIDADE_TECNICO, new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  public async listarEspecialidade(filtro: Filtro[]): Promise<EspecialidadeTecnico[] | null> {
    try {
      const res = await super.invoke('listar', [filtro]);
      return res.data.body as EspecialidadeTecnico[]; 
    
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }

}
