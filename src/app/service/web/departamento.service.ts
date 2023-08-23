import { Filtro } from '../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Departamento } from 'src/app/model/web/departamento';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class DepartamentoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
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

}
