import { ClienteLigacao } from './../../model/web/cliente-ligacao';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from '../../model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ClienteLigacaoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ClienteLigacaoService.name, ServiceConst.CLIENTE_LIGACAO, new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  salvar(clienteLigacao: ClienteLigacao) {
    return super.invoke('salvar', [clienteLigacao]);
  }

  excluir(id: number) {
    return super.invoke('excluir', [id]);
  }

}
