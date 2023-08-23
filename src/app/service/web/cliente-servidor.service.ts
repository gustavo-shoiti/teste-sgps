import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { ClienteServidor } from 'src/app/model/web/cliente-servidor';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';


@Injectable({
  providedIn: 'root'
})
export class ClienteServidorService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ClienteServidorService.name, ServiceConst.CLIENTE_SERVIDOR,new TokenCookieService(_cookieService));
  }

  localizarServidorCentral(codcli: number): Promise<ResponseAmf> {
    return super.invoke('localizarServidorCentral', [codcli]);
  }

  localizar(fkIdCliente: number): Promise<ResponseAmf> {
    return super.invoke('localizar', [fkIdCliente]);
  }

  salvar(clienteServidor: ClienteServidor){
    return super.invoke('salvar', [clienteServidor]);
  }

}
